"""
消息API完整测试脚本
"""
import json
import urllib.request
from datetime import datetime

BASE_URL = 'http://localhost:8000/api'

def test_api(name, method, url, data=None):
    """测试API的辅助函数"""
    print(f'\n=== {name} ===')
    try:
        if data:
            data_bytes = json.dumps(data).encode('utf-8')
            req = urllib.request.Request(
                url,
                data=data_bytes,
                headers={'Content-Type': 'application/json'},
                method=method
            )
        else:
            req = urllib.request.Request(url, method=method)

        response = urllib.request.urlopen(req)
        result = json.loads(response.read().decode('utf-8'))
        print(f'成功: {json.dumps(result, ensure_ascii=False, indent=2)}')
        return result
    except Exception as e:
        print(f'失败: {e}')
        return None

# 存储创建的消息ID
alert_ids = []

print('\n' + '='*60)
print('测试1: 老人端创建SOS紧急消息')
print('='*60)
now = datetime.now()
result = test_api(
    '老人端创建SOS消息',
    'POST',
    f'{BASE_URL}/elderly/alerts',
    {
        'family_id': 'family_001',
        'elderly_id': 1,
        'alert_type': 'sos_emergency',
        'level': 'high',
        'title': '紧急求助',
        'message': f'老人触发了紧急求助（{now.month}月{now.day}日 {now.strftime("%H:%M")}）',
        'metadata': {'location': '客厅', 'device': '平板'}
    }
)
if result:
    alert_ids.append(result['alert_id'])

print('\n' + '='*60)
print('测试2: 老人端创建联系家人消息')
print('='*60)
result = test_api(
    '老人端创建联系家人消息',
    'POST',
    f'{BASE_URL}/elderly/alerts',
    {
        'family_id': 'family_001',
        'elderly_id': 1,
        'alert_type': 'contact_family',
        'level': 'medium',
        'message': f'老人想要联系您（{now.month}月{now.day}日 {now.strftime("%H:%M")}）'
    }
)
if result:
    alert_ids.append(result['alert_id'])

print('\n' + '='*60)
print('测试3: 家属端获取消息列表（所有消息）')
print('='*60)
result = test_api(
    '获取所有消息',
    'GET',
    f'{BASE_URL}/family/alerts?family_id=family_001&limit=10'
)
if result:
    print(f'\n共有 {result["total"]} 条消息:')
    for alert in result['alerts'][:3]:
        print(f'  [{alert["level"]}] {alert["alert_type"]}: {alert["message"][:30]}...')

print('\n' + '='*60)
print('测试4: 家属端获取未处理消息')
print('='*60)
result = test_api(
    '获取未处理消息',
    'GET',
    f'{BASE_URL}/family/alerts?family_id=family_001&status=unhandled'
)
if result:
    print(f'\n未处理消息数: {result["total"]}')

print('\n' + '='*60)
print('测试5: 家属端标记消息为已读')
print('='*60)
if alert_ids:
    test_api(
        '标记消息已读',
        'POST',
        f'{BASE_URL}/family/alerts/{alert_ids[0]}/read'
    )

print('\n' + '='*60)
print('测试6: 家属端标记消息为已处理并回复')
print('='*60)
if alert_ids:
    test_api(
        '标记已处理并回复',
        'POST',
        f'{BASE_URL}/family/alerts/{alert_ids[0]}/handle',
        {
            'handled_by': 2,
            'reply_message': '已联系老人，情况正常'
        }
    )

print('\n' + '='*60)
print('测试7: 老人端获取家属回复')
print('='*60)
test_api(
    '获取家属回复',
    'GET',
    f'{BASE_URL}/elderly/alerts/replies?family_id=family_001&elderly_id=1'
)

print('\n' + '='*60)
print('测试8: 获取消息统计')
print('='*60)
result = test_api(
    '获取消息统计',
    'GET',
    f'{BASE_URL}/family/alerts/stats?family_id=family_001'
)
if result:
    print(f'\n统计信息:')
    print(f'  今日新增: {result["today_count"]}')
    print(f'  未处理: {result["status_stats"]["unhandled"]}')
    print(f'  已处理: {result["status_stats"]["handled"]}')
    print(f'  未读: {result["status_stats"]["unread"]}')
    print(f'  级别分布: {result["level_stats"]}')
    print(f'  类型分布: {result["type_stats"]}')

print('\n' + '='*60)
print('所有测试完成！')
print('='*60)
