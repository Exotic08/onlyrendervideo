"""Kiểm tra đầu ra, không sửa tập phim."""
import json,subprocess as sp, sys
from pathlib import Path
from PIL import Image
import numpy as np
from studio import verify
p=Path(sys.argv[1])
s=json.loads((p/'story.json').read_text(encoding='utf8'))
n=s['frames']
slug=s['slug']
def clean(text):return ' '.join(text.replace('|',' ').split())
voices=[(p/f'{kind}-{slug}.txt').read_text(encoding='utf8') for kind in ('01-SCRIPT','02-VOICE','02-VOICE-TRON')]
if len(set(map(clean,voices)))!=1 or voices[1].count('|')!=len(s['lines'])-1 or voices[1].strip().endswith('|') or clean(voices[0])!=clean(' '.join(a[2] for a in s['lines'])):raise ValueError('Bản giọng lệch nội dung hoặc sai ngăn đoạn')
o=p/'out'
if not (o/f'{slug}.srt').exists():raise ValueError('Thiếu SRT')
for fn in ('thumbnail.png','thumbnail_1280.jpg'):
    im=Image.open(o/fn)
    if fn.endswith('.jpg') and im.size!=(1280,720):raise ValueError('Sai kích thước ảnh bìa')
    im.verify()
streams=[]
for f in [o/(slug+'-khong-loi.mp4'),o/(slug+'.mp4')]:
    if not f.exists() and f.stem==slug:
        if (p/'timeline/voice.wav').exists() or (p/'demo.m4a').exists():raise ValueError('Thiếu bản có giọng')
        print('Chưa có giọng. Đã kiểm tra bản nhạc và hiệu ứng.')
        continue
    size=verify(f,n)
    pts=sorted(float(t) for t in sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','packet=pts_time','-of','csv=p=0',str(f)],text=True).splitlines() if t)
    if len(pts)!=n or any(abs(i/50-t)>.00002 for i,t in enumerate(pts)):raise ValueError('Mốc khung bị lệch')
    cmd=['ffmpeg','-nostdin','-v','error','-xerror','-i',str(f),'-vf','scale=160:90:flags=area','-an','-f','rawvideo','-pix_fmt','gray','pipe:1']
    prev=None
    import hashlib
    h=hashlib.sha256()
    same=[]
    with sp.Popen(cmd,stdout=sp.PIPE) as proc:
        for i in range(n):
            block=proc.stdout.read(160*90)
            if len(block)!=14400:raise ValueError('Không đọc đủ hình')
            if prev==block:same.append(i)
            h.update(block)
            prev=block
        if proc.wait():raise ValueError('Lỗi giải mã hình')
    streams.append(h.hexdigest())
    pcm=sp.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(f),'-vn','-ac','1','-ar','8000','-f','s16le','pipe:1'])
    if np.abs(np.frombuffer(pcm,dtype='<i2').astype('i4')).max()<20:raise ValueError('Âm thanh trống')
    print(f.name,size,n,'khung · 50 fps · Số khung liên tiếp giống nhau ở 160×90',len(same))
if len(set(streams))!=1:raise ValueError('Hình khác nhau giữa hai bản')
print('Đạt kiểm tra tệp. Duyệt bước chân, chuyển động, nhịp thoại và chất liệu bằng mắt và tai.')
