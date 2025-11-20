import requests
from datetime import datetime

BASE_URL = 'http://localhost:8000/api'
FAMILY_ID = 'family_001'

print("=== 测试留言API ===\n")

# 1. 测试获取待播放留言
print("1. 测试获取待播放留言...")
try:
    response = requests.get(f'{BASE_URL}/elderly/messages/pending', params={'family_id': FAMILY_ID})
    print(f"   状态码: {response.status_code}")
    if response.ok:
        data = response.json()
        messages = data.get('messages', [])
        print(f"   待播放留言数量: {len(messages)}")
        for msg in messages:
            print(f"   - ID: {msg['id']}, {msg['sender_relation']} {msg['sender_name']}, 预约: {msg['scheduled_time']}")
    else:
        print(f"   错误: {response.text}")
except Exception as e:
    print(f"   异常: {e}")

print()

# 2. 测试获取所有留言
print("2. 测试获取所有留言...")
try:
    response = requests.get(f'{BASE_URL}/elderly/messages', params={'family_id': FAMILY_ID})
    print(f"   状态码: {response.status_code}")
    if response.ok:
        data = response.json()
        messages = data.get('messages', [])
        print(f"   留言总数: {len(messages)}")
        for msg in messages:
            print(f"   - ID: {msg['id']}, 已播放: {msg['played']}, 预约: {msg['scheduled_time']}")
    else:
        print(f"   错误: {response.text}")
except Exception as e:
    print(f"   异常: {e}")

print()

# 3. 显示当前时间（用于对比）
print(f"3. 当前时间: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
