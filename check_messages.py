import sqlite3
from datetime import datetime

conn = sqlite3.connect('server/kinecho.db')
cursor = conn.cursor()

print("=== 检查留言数据 ===\n")

cursor.execute('''
    SELECT id, sender_name, sender_relation, scheduled_time, played, played_at, created_at
    FROM family_messages
    ORDER BY id DESC
    LIMIT 5
''')

rows = cursor.fetchall()

if not rows:
    print("数据库中没有留言")
else:
    print(f"找到 {len(rows)} 条留言:\n")
    for row in rows:
        msg_id, sender_name, sender_relation, scheduled_time, played, played_at, created_at = row
        print(f"ID: {msg_id}")
        print(f"  发送者: {sender_relation} {sender_name}")
        print(f"  预约时间: {scheduled_time}")
        print(f"  已播放: {'是' if played else '否'}")
        print(f"  播放时间: {played_at if played_at else '未播放'}")
        print(f"  创建时间: {created_at}")

        # 检查预约时间是否已到
        try:
            scheduled = datetime.fromisoformat(scheduled_time.replace('Z', '+00:00'))
            now = datetime.now()
            if scheduled <= now:
                print(f"  ⏰ 预约时间已到 (已过 {(now - scheduled).total_seconds() / 60:.1f} 分钟)")
            else:
                print(f"  ⏰ 预约时间未到 (还有 {(scheduled - now).total_seconds() / 60:.1f} 分钟)")
        except:
            print(f"  ⏰ 时间格式解析失败")

        print()

# 检查待播放的留言
print("\n=== 待播放的留言（预约时间已到且未播放）===\n")
cursor.execute('''
    SELECT id, sender_name, sender_relation, scheduled_time
    FROM family_messages
    WHERE played = 0
      AND scheduled_time <= datetime('now', 'localtime')
      AND is_active = 1
    ORDER BY scheduled_time ASC
''')

pending = cursor.fetchall()
if not pending:
    print("没有待播放的留言")
else:
    print(f"找到 {len(pending)} 条待播放留言:")
    for row in pending:
        print(f"  ID: {row[0]} - {row[2]} {row[1]} - 预约时间: {row[3]}")

conn.close()
