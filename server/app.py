"""
KinEcho 服务端 - Flask应用主入口
支持家人端和老人端的日程同步管理
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import sqlite3
import os

app = Flask(__name__)
CORS(app)  # 允许跨域请求

# 数据库配置
DB_PATH = os.path.join(os.path.dirname(__file__), 'kinecho.db')

def get_db():
    """获取数据库连接"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # 返回字典格式
    return conn

def init_db():
    """初始化数据库"""
    conn = get_db()
    cursor = conn.cursor()

    # 用户表
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_type TEXT NOT NULL,  -- 'family' 或 'elderly'
            name TEXT NOT NULL,
            phone TEXT,
            family_id TEXT,  -- 家庭组ID，关联家人和老人
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 日程/护理计划表
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS schedules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            family_id TEXT NOT NULL,  -- 家庭组ID
            title TEXT NOT NULL,  -- 日程标题
            description TEXT,  -- 详细描述
            schedule_type TEXT,  -- 类型：medication(用药)、exercise(运动)、meal(饮食)、checkup(检查)等
            schedule_time TIMESTAMP NOT NULL,  -- 日程时间
            repeat_type TEXT DEFAULT 'once',  -- 重复类型：once, daily, weekly, monthly
            repeat_days TEXT,  -- 重复的星期几，JSON格式：[1,3,5]
            status TEXT DEFAULT 'pending',  -- 状态：pending(待执行), completed(已完成), skipped(已放弃), missed(已错过)
            completed_at TIMESTAMP,  -- 完成时间
            auto_remind INTEGER DEFAULT 1,  -- 数字人自动播报：1=启用，0=禁用
            is_active INTEGER DEFAULT 1,  -- 是否启用
            created_by INTEGER,  -- 创建者用户ID
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (created_by) REFERENCES users(id)
        )
    ''')

    # 提醒记录表
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS reminders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            schedule_id INTEGER NOT NULL,
            elderly_id INTEGER NOT NULL,  -- 老人用户ID
            remind_time TIMESTAMP NOT NULL,  -- 提醒时间
            status TEXT DEFAULT 'pending',  -- pending, completed, missed, dismissed
            completed_at TIMESTAMP,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (schedule_id) REFERENCES schedules(id),
            FOREIGN KEY (elderly_id) REFERENCES users(id)
        )
    ''')

    conn.commit()
    conn.close()

# ==================== 家人端 API ====================

@app.route('/api/family/schedules', methods=['GET'])
def get_family_schedules():
    """获取家庭所有日程"""
    family_id = request.args.get('family_id')
    if not family_id:
        return jsonify({'error': '缺少family_id参数'}), 400

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        SELECT s.*, u.name as creator_name
        FROM schedules s
        LEFT JOIN users u ON s.created_by = u.id
        WHERE s.family_id = ? AND s.is_active = 1
        ORDER BY s.schedule_time DESC
    ''', (family_id,))

    schedules = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({'schedules': schedules})

@app.route('/api/family/schedules', methods=['POST'])
def create_schedule():
    """创建新日程"""
    data = request.json

    required_fields = ['family_id', 'title', 'schedule_time']
    if not all(field in data for field in required_fields):
        return jsonify({'error': '缺少必需字段'}), 400

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        INSERT INTO schedules (
            family_id, title, description, schedule_type,
            schedule_time, repeat_type, repeat_days, auto_remind, created_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        data['family_id'],
        data['title'],
        data.get('description', ''),
        data.get('schedule_type', 'other'),
        data['schedule_time'],
        data.get('repeat_type', 'once'),
        data.get('repeat_days', ''),
        data.get('auto_remind', 1),
        data.get('created_by')
    ))

    schedule_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return jsonify({'success': True, 'schedule_id': schedule_id}), 201

@app.route('/api/family/schedules/<int:schedule_id>', methods=['PUT'])
def update_schedule(schedule_id):
    """更新日程"""
    data = request.json

    conn = get_db()
    cursor = conn.cursor()

    # 构建更新语句
    update_fields = []
    params = []

    for field in ['title', 'description', 'schedule_type', 'schedule_time', 'repeat_type', 'repeat_days', 'auto_remind', 'status']:
        if field in data:
            update_fields.append(f"{field} = ?")
            params.append(data[field])

    if not update_fields:
        return jsonify({'error': '没有要更新的字段'}), 400

    update_fields.append("updated_at = CURRENT_TIMESTAMP")
    params.append(schedule_id)

    cursor.execute(f'''
        UPDATE schedules
        SET {', '.join(update_fields)}
        WHERE id = ?
    ''', params)

    conn.commit()
    conn.close()

    return jsonify({'success': True})

@app.route('/api/family/schedules/<int:schedule_id>', methods=['DELETE'])
def delete_schedule(schedule_id):
    """删除日程（软删除）"""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        UPDATE schedules
        SET is_active = 0, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    ''', (schedule_id,))

    conn.commit()
    conn.close()

    return jsonify({'success': True})

# ==================== 老人端 API ====================

@app.route('/api/elderly/schedules/today', methods=['GET'])
def get_today_schedules():
    """获取老人今日日程"""
    family_id = request.args.get('family_id')
    if not family_id:
        return jsonify({'error': '缺少family_id参数'}), 400

    conn = get_db()
    cursor = conn.cursor()

    # 获取今天的日期范围
    today = datetime.now().strftime('%Y-%m-%d')

    cursor.execute('''
        SELECT * FROM schedules
        WHERE family_id = ?
        AND is_active = 1
        AND (
            (repeat_type = 'once' AND DATE(schedule_time) = DATE(?))
            OR repeat_type = 'daily'
            OR (repeat_type = 'weekly' AND CAST(strftime('%w', ?) AS INTEGER) IN (
                SELECT value FROM json_each(repeat_days)
            ))
        )
        ORDER BY TIME(schedule_time)
    ''', (family_id, today, today))

    schedules = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({'schedules': schedules})

@app.route('/api/elderly/schedules/upcoming', methods=['GET'])
def get_upcoming_schedules():
    """获取即将到来的日程（下一小时内）"""
    family_id = request.args.get('family_id')
    elderly_id = request.args.get('elderly_id')

    if not family_id:
        return jsonify({'error': '缺少family_id参数'}), 400

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        SELECT * FROM schedules
        WHERE family_id = ?
        AND is_active = 1
        AND datetime(schedule_time) BETWEEN datetime('now') AND datetime('now', '+1 hour')
        ORDER BY schedule_time
    ''', (family_id,))

    schedules = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({'schedules': schedules})

@app.route('/api/elderly/reminders/<int:reminder_id>/complete', methods=['POST'])
def complete_reminder(reminder_id):
    """标记提醒为已完成"""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        UPDATE reminders
        SET status = 'completed', completed_at = CURRENT_TIMESTAMP
        WHERE id = ?
    ''', (reminder_id,))

    conn.commit()
    conn.close()

    return jsonify({'success': True})

@app.route('/api/elderly/reminders/<int:reminder_id>/dismiss', methods=['POST'])
def dismiss_reminder(reminder_id):
    """忽略提醒"""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        UPDATE reminders
        SET status = 'dismissed'
        WHERE id = ?
    ''', (reminder_id,))

    conn.commit()
    conn.close()

    return jsonify({'success': True})

@app.route('/api/elderly/schedules/<int:schedule_id>/status', methods=['POST'])
def update_schedule_status(schedule_id):
    """更新日程状态"""
    data = request.json
    status = data.get('status')  # pending, completed, skipped, missed

    if status not in ['pending', 'completed', 'skipped', 'missed']:
        return jsonify({'error': '无效的状态值'}), 400

    conn = get_db()
    cursor = conn.cursor()

    # 如果状态是 completed，记录完成时间
    if status == 'completed':
        cursor.execute('''
            UPDATE schedules
            SET status = ?, completed_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        ''', (status, schedule_id))
    else:
        cursor.execute('''
            UPDATE schedules
            SET status = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        ''', (status, schedule_id))

    conn.commit()
    conn.close()

    return jsonify({'success': True})

# ==================== 用户管理 API ====================

@app.route('/api/users', methods=['POST'])
def create_user():
    """创建用户"""
    data = request.json

    required_fields = ['user_type', 'name', 'family_id']
    if not all(field in data for field in required_fields):
        return jsonify({'error': '缺少必需字段'}), 400

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        INSERT INTO users (user_type, name, phone, family_id)
        VALUES (?, ?, ?, ?)
    ''', (
        data['user_type'],
        data['name'],
        data.get('phone', ''),
        data['family_id']
    ))

    user_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return jsonify({'success': True, 'user_id': user_id}), 201

@app.route('/api/users/<string:family_id>', methods=['GET'])
def get_family_users(family_id):
    """获取家庭成员列表"""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        SELECT * FROM users
        WHERE family_id = ?
        ORDER BY user_type, created_at
    ''', (family_id,))

    users = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({'users': users})

# ==================== 健康检查 ====================

@app.route('/api/health', methods=['GET'])
def health_check():
    """健康检查端点"""
    return jsonify({'status': 'ok', 'timestamp': datetime.now().isoformat()})

if __name__ == '__main__':
    # 初始化数据库
    init_db()
    print("数据库初始化完成")

    # 启动应用
    app.run(host='0.0.0.0', port=8000, debug=True)
