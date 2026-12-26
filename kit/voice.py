"""Kết xuất giọng từ từng đoạn đánh số hoặc một tệp duy nhất."""
from pathlib import Path
import json,re,subprocess,wave
def audiofile(src):
    return subprocess.check_output(['ffmpeg','-nostdin','-v','error','-i',str(src),'-vn','-ac','1','-ar','48000','-f','s16le','-'])
def ts(v):
    sec,ms=divmod(round(v*1000),1000)
    return f'{sec//3600:02d}:{sec//60%60:02d}:{sec%60:02d},{ms:03d}'
def subtitles(lines):
    return '\n'.join(f'{i+1}\n{ts(a)} --> {ts(b)}\n{line}\n' for i,(a,b,line) in enumerate(lines))
def sync(p,s,single=None,folder=None,markers=None):
    base=p/'timeline'
    base.mkdir(exist_ok=True)
    lines=s['lines']
    duration=s['frames']/50
    mode='plan'
    if not lines:raise ValueError('Thiếu lời đọc trong story.json')
    if single and folder:raise ValueError('Chọn một nguồn âm thanh.')
    if single:
        data=audiofile(single)
        if not data:raise ValueError('Tệp giọng trống.')
        end=len(data)/96000
        if end>duration+.005:raise ValueError(f'Voice dài {end:.3f} giây, cần tăng frames và sửa cảnh. Không tự cắt lời.')
        if markers:
            points=json.loads(Path(markers).read_text(encoding='utf-8-sig'))
            if len(points)!=len(lines):raise ValueError('Số mốc khác số câu')
            lines=[[float(a),float(b),line[2]] for (a,b),line in zip(points,lines)]
            mode='markers'
        else:
            mode='planned-single'
            print('Giọng gộp dùng mốc dự kiến. Nghe lại và sửa mốc bằng --markers nếu lệch.')
        if lines[-1][0]>=end: raise ValueError('Câu cuối bắt đầu sau khi hết tệp. Hãy sửa mốc.')
    elif folder:
        files={}
        for f in Path(folder).iterdir():
            if f.suffix.lower() not in {'.mp3','.wav','.ogg','.m4a','.aac','.flac'}:continue
            m=re.match(r'^(\d+)',f.stem)
            if not m:continue
            i=int(m[1])
            if i in files:raise ValueError(f'Trùng đoạn {i}')
            files[i]=f
        if sorted(files)!=list(range(1,len(lines)+1)):raise ValueError(f'Cần đủ các đoạn từ 1 đến {len(lines)}. Đã có {sorted(files)}')
        mode='segments'
        track=bytearray(s['frames']*1920)
        for i,(a,b,line) in enumerate(lines):
            clip=audiofile(files[i+1])
            if not clip:raise ValueError(f'Đoạn {i+1} trống.')
            start=round(a*48000)*2
            end=(start+len(clip))/96000
            limit=lines[i+1][0] if i+1<len(lines) else duration
            if end>limit+.00001:raise ValueError(f'Đoạn {i+1} kết thúc {end:.3f}s vượt mốc {limit:.3f}s. Cần dời mốc hoặc thu gọn.')
            track[start:start+len(clip)]=clip
            lines[i]=[a,end,line]
        data=bytes(track)
    prev=0
    for a,b,line in lines:
        if not (prev<=a<b<=duration and line.strip()):raise ValueError('Mốc sai thứ tự hoặc vượt thời lượng')
        prev=b
    if mode!='plan':
        with wave.open(str(base/'voice.wav'),'wb') as f:
            f.setparams((1,2,48000,0,'NONE','NONE'))
            f.writeframes(data)
    (base/'timeline.json').write_text(json.dumps(dict(mode=mode,lines=lines),ensure_ascii=False,indent=2),encoding='utf8')
    (base/'subtitles.srt').write_text(subtitles(lines),encoding='utf-8')
    (base/'transcript.txt').write_text(''.join(f'{i+1:03}  {a:07.3f} – {b:07.3f}  {line}\n' for i,(a,b,line) in enumerate(lines)),encoding='utf-8')
    return mode
