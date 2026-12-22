import re
import subprocess
import time
import xml.etree.ElementTree as ET

def adb(*args):
    return subprocess.check_output(['adb', *args], text=True, timeout=40)

def hierarchy():
    adb('shell', 'uiautomator', 'dump', '/sdcard/window.xml')
    return ET.fromstring(adb('shell', 'cat', '/sdcard/window.xml'))

def find(label, wait=25):
    end = time.time() + wait
    while time.time() < end:
        try:
            root = hierarchy()
        except (subprocess.CalledProcessError, ET.ParseError):
            time.sleep(2)
            continue
        for node in root.iter('node'):
            if label in node.get('text', '') or label in node.get('content-desc', ''):
                return node
        time.sleep(1)
    root = hierarchy()
    print('Visible UI:', [(n.get('text'), n.get('content-desc'), n.get('class')) for n in root.iter('node')], flush=True)
    logs = adb('logcat', '-d', '-t', '500', '-v', 'brief')
    print('\n'.join(line for line in logs.splitlines() if 'chromium' in line.lower() or 'AndroidRuntime' in line), flush=True)
    raise AssertionError('Could not find UI element: ' + label)

def tap(label):
    node = find(label)
    nums = [int(x) for x in re.findall(r'\d+', node.get('bounds', ''))]
    if len(nums) != 4:
        raise AssertionError('Missing bounds: ' + label)
    adb('shell', 'input', 'tap', str((nums[0]+nums[2])//2), str((nums[1]+nums[3])//2))
    time.sleep(1)

adb('shell', 'am', 'start', '-n', 'com.silencer3zz.fandian.live/com.silencer3zz.fandian.MainActivity')
tap('记一餐')
tap('拍照记餐')
find('拍一张')
tap('关闭')
tap('照片回顾')
find('照片回顾')
tap('关闭')
tap('记录米饭（熟）')
find('加入今日记录')
tap('×')
tap('我的')
tap('操作自检')
find('开始自检')
tap('开始自检')
find('复制结果')
print('PASS Android emulator photo, gallery, food modal and diagnostics')

# Back returns to the home screen, then backgrounds the running task.
adb('shell', 'input', 'keyevent', 'KEYCODE_BACK')
time.sleep(1)
find('记一餐')
adb('shell', 'input', 'keyevent', 'KEYCODE_BACK')
time.sleep(1)
foreground = adb('shell', 'dumpsys', 'activity', 'activities')
if re.search(r'mResumedActivity.*com\.silencer3zz\.fandian\.live', foreground):
    raise AssertionError('Second back did not background app')
adb('shell', 'am', 'start', '-n', 'com.silencer3zz.fandian.live/com.silencer3zz.fandian.MainActivity')
find('记一餐')
print('PASS back to home, background and resume')
