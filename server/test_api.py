"""
API 测试脚本
演示如何调用 KinEcho 服务端 API
"""
import requests
import json
from datetime import datetime, timedelta

BASE_URL = 'http://localhost:8000/api'

def test_health_check():
    """测试健康检查"""
    print("\n=== 测试健康检查 ===")
    response = requests.get(f'{BASE_URL}/health')
    print(f"状态码: {response.status_code}")
    print(f"响应: {response.json()}")

def test_create_users():
    """创建测试用户"""
    print("\n=== 创建用户 ===")

    # 创建家人用户
    family_user = {
        "user_type": "family",
        "name": "张女士",
        "phone": "13800138001",
        "family_id": "family_001"
    }
    response = requests.post(f'{BASE_URL}/users', json=family_user)
    print(f"创建家人用户: {response.json()}")

    # 创建老人用户
    elderly_user = {
        "user_type": "elderly",
        "name": "张奶奶",
        "phone": "13800138002",
        "family_id": "family_001"
    }
    response = requests.post(f'{BASE_URL}/users', json=elderly_user)
    print(f"创建老人用户: {response.json()}")

    return response.json().get('user_id')

def test_get_family_users():
    """获取家庭成员"""
    print("\n=== 获取家庭成员 ===")
    response = requests.get(f'{BASE_URL}/users/family_001')
    print(f"家庭成员: {json.dumps(response.json(), indent=2, ensure_ascii=False)}")

def test_create_schedules():
    """创建日程"""
    print("\n=== 创建日程 ===")

    # 单次用药提醒
    schedule1 = {
        "family_id": "family_001",
        "title": "早晨服药",
        "description": "服用降压药1片（苯磺酸氨氯地平）",
        "schedule_type": "medication",
        "schedule_time": (datetime.now() + timedelta(hours=1)).strftime('%Y-%m-%d %H:%M:%S'),
        "repeat_type": "daily",
        "created_by": 1
    }
    response = requests.post(f'{BASE_URL}/family/schedules', json=schedule1)
    print(f"创建每日用药: {response.json()}")

    # 每周运动计划
    schedule2 = {
        "family_id": "family_001",
        "title": "户外散步",
        "description": "在公园散步30分钟",
        "schedule_type": "exercise",
        "schedule_time": (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d 09:00:00'),
        "repeat_type": "weekly",
        "repeat_days": "[1,3,5]",  # 周一、三、五
        "created_by": 1
    }
    response = requests.post(f'{BASE_URL}/family/schedules', json=schedule2)
    print(f"创建每周运动: {response.json()}")

    # 饮食提醒
    schedule3 = {
        "family_id": "family_001",
        "title": "午餐时间",
        "description": "记得按时吃午饭，少盐少油",
        "schedule_type": "meal",
        "schedule_time": datetime.now().strftime('%Y-%m-%d 12:00:00'),
        "repeat_type": "daily",
        "created_by": 1
    }
    response = requests.post(f'{BASE_URL}/family/schedules', json=schedule3)
    print(f"创建每日用餐: {response.json()}")

def test_get_schedules():
    """获取日程列表"""
    print("\n=== 获取所有日程 ===")
    response = requests.get(f'{BASE_URL}/family/schedules', params={'family_id': 'family_001'})
    schedules = response.json().get('schedules', [])
    print(f"找到 {len(schedules)} 个日程:")
    for schedule in schedules:
        print(f"  - [{schedule['schedule_type']}] {schedule['title']} @ {schedule['schedule_time']}")

def test_update_schedule():
    """更新日程"""
    print("\n=== 更新日程 ===")

    # 先获取一个日程ID
    response = requests.get(f'{BASE_URL}/family/schedules', params={'family_id': 'family_001'})
    schedules = response.json().get('schedules', [])

    if schedules:
        schedule_id = schedules[0]['id']
        update_data = {
            "title": "早晨服药（已更新）",
            "description": "服用降压药2片，餐后服用"
        }
        response = requests.put(f'{BASE_URL}/family/schedules/{schedule_id}', json=update_data)
        print(f"更新结果: {response.json()}")

def test_elderly_today_schedules():
    """获取老人今日日程"""
    print("\n=== 获取今日日程 ===")
    response = requests.get(f'{BASE_URL}/elderly/schedules/today', params={'family_id': 'family_001'})
    schedules = response.json().get('schedules', [])
    print(f"今日有 {len(schedules)} 个日程:")
    for schedule in schedules:
        print(f"  - {schedule['title']} @ {schedule['schedule_time']}")

def test_elderly_upcoming_schedules():
    """获取即将到来的日程"""
    print("\n=== 获取即将到来的日程 ===")
    response = requests.get(f'{BASE_URL}/elderly/schedules/upcoming',
                          params={'family_id': 'family_001', 'elderly_id': '2'})
    schedules = response.json().get('schedules', [])
    print(f"即将到来的日程: {len(schedules)} 个")
    for schedule in schedules:
        print(f"  - {schedule['title']} @ {schedule['schedule_time']}")

def test_delete_schedule():
    """删除日程"""
    print("\n=== 删除日程 ===")

    # 获取最后一个日程
    response = requests.get(f'{BASE_URL}/family/schedules', params={'family_id': 'family_001'})
    schedules = response.json().get('schedules', [])

    if schedules:
        schedule_id = schedules[-1]['id']
        print(f"删除日程 ID: {schedule_id}")
        response = requests.delete(f'{BASE_URL}/family/schedules/{schedule_id}')
        print(f"删除结果: {response.json()}")

if __name__ == '__main__':
    print("=" * 50)
    print("KinEcho API 测试")
    print("=" * 50)

    try:
        # 按顺序执行测试
        test_health_check()
        test_create_users()
        test_get_family_users()
        test_create_schedules()
        test_get_schedules()
        test_update_schedule()
        test_elderly_today_schedules()
        test_elderly_upcoming_schedules()
        # test_delete_schedule()  # 取消注释以测试删除

        print("\n" + "=" * 50)
        print("测试完成！")
        print("=" * 50)

    except requests.exceptions.ConnectionError:
        print("\n错误: 无法连接到服务器。请确保服务已启动 (python app.py)")
    except Exception as e:
        print(f"\n错误: {e}")
