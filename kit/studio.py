"""Lệnh dựng V3. Thao tác trên bản sao của kit trong thư mục làm việc."""
import argparse,hashlib,json,os,sys,subprocess as sp,shutil,math,re,time
from pathlib import Path
from compile import compile_scene
from voice import sync,subtitles
K=Path(__file__).resolve().parent
ENV=dict(os.environ,MESA_SHADER_CACHE_DISABLE='true',OPENBLAS_NUM_THREADS='1',PYTHONUNBUFFERED='1')
def run(*args,**kw):
    return sp.run([str(x) for x in args],check=True,env=ENV,**kw)
def ff(*args):
    run('ffmpeg','-nostdin','-y','-v','error',*args)
def probe(f):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(f)]))['streams']
def progress(stage,**d):
    msg=json.dumps(dict(stage=stage,**d),ensure_ascii=False)
    print(msg,flush=True)
    with (B/'progress.jsonl').open('a',encoding='utf8') as f:f.write(msg+'\n')
def verify(f,n,sound=True):
    streams=probe(f)
    v=next(x for x in streams if x['codec_type']=='video')
    if not (int(v['nb_frames'])==n and v['avg_frame_rate']=='50/1' and abs(float(v['duration'])-n/50)<.001 and v['codec_name']=='h264'):raise ValueError(f'Dữ liệu video sai {f}')
    if sound and not any(x['codec_type']=='audio' and x['codec_name']=='aac' and abs(float(x['duration'])-n/50)<.035 for x in streams):raise ValueError(f'Âm thanh không khớp {f}')
    return (v['width'],v['height'])
def pipeline(commands,env,timeout):
    procs=[]
    with (B/'render.log').open('ab') as log:
        try:
            for j,cmd in enumerate(commands):
                prev=procs[-1].stdout if procs else sp.DEVNULL
                p=sp.Popen([str(x) for x in cmd],stdin=prev,stdout=sp.PIPE if j+1<len(commands) else sp.DEVNULL,stderr=log,cwd=K,env=env)
                if procs:prev.close()
                procs.append(p)
            start=time.monotonic()
            while any(proc.poll() is None for proc in procs):
                if any(proc.poll() not in (None,0) for proc in procs):raise RuntimeError('Lỗi lệnh dựng. Xem build/render.log')
                if time.monotonic()-start>timeout:raise TimeoutError('Dựng quá thời hạn của một đoạn. Xem build/render.log')
                time.sleep(.15)
            if any(proc.returncode for proc in procs):raise RuntimeError('Dựng thất bại. Xem build/render.log')
        finally:
            for proc in procs:
                if proc.poll() is None:proc.kill()
                proc.wait()
def validate():
    n=S['frames']
    cuts=[x[0] for x in S['shots']]
    if not (isinstance(n,int) and n>0 and cuts[0]==0 and sorted(set(cuts))==cuts and all(isinstance(i,int) and i<n for i in cuts) and 0<=S['thumb']<n):raise ValueError('Kiểm tra lại số khung và danh sách cảnh.')
    if not re.fullmatch('[a-z0-9]+(?:-[a-z0-9]+)*',S['slug']):raise ValueError('Slug không hợp lệ')
    if not demo and not (P/'scenes.js').is_file():raise ValueError('Cần viết scenes.js riêng cho tập mới trước khi dựng.')
    if demo and (S['slug']!='cu-sut-90' or n!=1200):raise ValueError('Mẫu V3 có 1200 khung. Tập mới phải có scenes.js riêng.')
    if not demo and (K/'projects/02-dung-thoi-gian/scenes.js').exists() and (P/'scenes.js').read_text(encoding='utf8').strip()==(K/'projects/02-dung-thoi-gian/scenes.js').read_text(encoding='utf8').strip() and S['slug']!='dung-thoi-gian':raise ValueError('Hãy thay cảnh mẫu bằng cảnh mới của tập này.')
def doctor():
    for cmd in ['node','ffmpeg','ffprobe']:
        if not shutil.which(cmd):raise RuntimeError('Thiếu '+cmd)
    run('node','-e',"require('@napi-rs/canvas')",cwd=K)
    run(sys.executable,'-c',"import numpy,PIL,moderngl as gl; print(gl.create_standalone_context(backend='egl').info['GL_RENDERER'])",cwd=K)
    if 'libx264' not in sp.check_output(['ffmpeg','-v','error','-encoders'],text=True):raise RuntimeError('FFmpeg thiếu libx264')
    print('OK · Python, EGL, Node, Canvas, FFmpeg và ffprobe')
def sheet():
    from PIL import Image,ImageDraw,ImageFont
    folder=B/'sheets'
    folder.mkdir(exist_ok=True)
    samples=[(i+1,round(a+(b-a-1)*.58)) for i,((a,_),(b,_)) in enumerate(zip(S['shots'],S['shots'][1:]+[[S['frames'],'']])) if a<6000 or A.all]
    if S['thumb'] not in [f for j,f in samples]:samples.append((0,S['thumb']))
    for idx in range(0,len(samples),12):
        batch=samples[idx:idx+12]
        times=[f'{f/50:.2f}' for _,f in batch]
        pipeline([['node',js,'cams',*times],[sys.executable,py],['node',js,'check',*times]],dict(ENV,V3_FRAMES=str(B/'frames')),A.timeout)
        im=Image.new('RGB',(3*480,math.ceil(len(batch)/3)*308),'#131b38')
        draw=ImageDraw.Draw(im)
        font=ImageFont.truetype(str(K/'fonts/NotoSans-Bold.ttf'),17)
        for j,((num,f),sec) in enumerate(zip(batch,times)):
            pic=Image.open(B/'frames'/('d'+sec+'.jpg'))
            if num==0 or f==S['thumb']:thumbnail(pic)
            x,y=j%3*480,j//3*308
            im.paste(pic.resize((480,270),Image.Resampling.LANCZOS),(x,y))
            draw.text((x+12,y+273),f'{"Bìa" if not num else "Cảnh "+str(num)}   /   {sec} s',font=font,fill='#ffe999')
        im.save(folder/f'sheet_{idx//12+1:02}.jpg',quality=94)
    print(folder)
def thumbnail(pic):
    from PIL import Image
    pic.convert('RGB').save(O/'thumbnail.png')
    pic.resize((1280,720),Image.Resampling.LANCZOS).convert('RGB').save(O/'thumbnail_1280.jpg',quality=94)
def silent(n):
    size='1280:720' if A.action=='preview' or A.height==720 else '1920:1080'
    fingerprint=hashlib.sha256(js.read_bytes()+py.read_bytes()+size.encode()+str(n).encode()).hexdigest()[:18]
    exact=demo and size=='1920:1080'
    if exact:fingerprint+='-'+hashlib.sha256((K/'src/kick-angle.js').read_bytes()).hexdigest()[:10]
    job=B/('segments-'+fingerprint)
    job.mkdir(exist_ok=True)
    parts=[]
    edges=([0,132,276,384,420,452,564,678,810,926,1044] if demo else list(range(0,n,120)))
    edges=[v for v in edges if v<n]+[n]
    for lo,hi in zip(edges,edges[1:]):
        f=job/f'shot-{lo}.mp4'
        if not f.exists() or A.fresh:
            tmp=f.with_suffix('.part.mp4')
            # The reference edit uses two takes. Keep the original GOP of the low angle.
            low=exact and lo==420
            active=K/'src/kick-angle.js' if low else js
            encoded=job/'low-take.mp4' if low else tmp
            pipeline([['node',active,'cams'],[sys.executable,py],['node',active,'render'],['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','50','-i','pipe:0','-an',*(['-vf','scale='+size+':flags=lanczos'] if size!='1920:1080' else []),'-c:v','libx264','-threads','2','-preset','veryfast','-g','50','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',encoded]],dict(ENV,ST=str(384 if low else lo),END=str(hi)),A.timeout)
            if low:
                ff('-i',encoded,'-map','0:v','-c','copy','-f','segment','-segment_frames','36','-reset_timestamps','1',job/'angle%d.mp4')
                (job/'angle1.mp4').replace(tmp)
            verify(tmp,hi-lo,False)
            tmp.replace(f)
        verify(f,hi-lo,False)
        progress('render',frame=hi,total=n,percent=round(hi/n*94))
        if exact and lo==384:continue
        if exact and lo==420:
            (job/'take.txt').write_text('file shot-384.mp4\nduration 0.72\nfile shot-420.mp4\nduration 0.64\n',encoding='utf8')
            f=job/'action.mp4'
            ff('-f','concat','-i',job/'take.txt','-c','copy',f)
            verify(f,68,False)
        parts.append('file '+f.name+'\n')
    listing=job/'list.txt'
    listing.write_text(''.join(parts),encoding='utf8')
    target=B/('preview_silent.mp4' if A.action=='preview' else 'video_silent.mp4')
    progress('concat')
    ff('-f','concat','-safe','1','-i',listing,'-c','copy','-movflags','+faststart',target)
    verify(target,n,False)
    return target
def sound(n,film):
    progress('mix')
    sec=str(n/50)
    actual=P/'timeline'
    if not (actual/'timeline.json').exists():sync(P,S)
    meta=json.loads((actual/'timeline.json').read_text(encoding='utf8'))
    if [l[2] for l in meta['lines']]!=[l[2] for l in S['lines']]:raise ValueError('Lời đã đổi, hãy chạy voice lại.')
    hasvoice=meta['mode']!='plan'
    if [x[0] for x in meta['lines']]!=[x[0] for x in S['lines']] and meta['mode']!='markers':raise ValueError('Mốc mới chưa đồng bộ. Chạy voice lại.')
    if not hasvoice and meta['lines']!=S['lines']:raise ValueError('Mốc đã đổi, chạy voice lại.')
    if demo:
        audio=P/'mix.m4a'
    else:
        if (P/'audio.py').is_file():run(sys.executable,P/'audio.py',cwd=K)
        music,fx=[(P if (P/f).exists() else B)/f for f in ('music.wav','fx.wav')]
        if not music.exists() or not fx.exists():raise FileNotFoundError('Cần music.wav và fx.wav hoặc audio.py tạo hai tệp này.')
        for track in [music,fx]:
            if float(probe(track)[0]['duration'])<float(sec)-.08:raise ValueError(f'Âm thanh ngắn hơn đoạn dựng {track.name}')
        audio=B/'mix.m4a'
        ff('-i',music,'-i',fx,'-filter_complex','[0:a][1:a]amix=inputs=2:normalize=0,apad,atrim=duration='+sec+',loudnorm=I=-20:TP=-2:LRA=7[a]','-map','[a]','-ar','48000','-c:a','aac','-b:a','160k',audio)
    def mux(a,out):
        ff('-i',film,'-i',a,'-map','0:v','-map','1:a','-c','copy','-t',sec,'-movflags','+faststart',out)
        verify(out,n)
    prefix=S['slug']
    if A.action!='preview':
        mux(audio,O/(prefix+'-khong-loi.mp4'))
        (O/(prefix+'.srt')).write_text(subtitles(meta['lines']),encoding='utf8')
    if hasvoice:
        mixed=B/'voiced.m4a'
        ff('-i',audio,'-i',actual/'voice.wav','-filter_complex','[0:a]volume=0.38[m];[m][1:a]amix=inputs=2:normalize=0,apad,atrim=duration='+sec+',loudnorm=I=-16:TP=-1.5:LRA=7[a]','-map','[a]','-ar','48000','-c:a','aac','-b:a','160k',mixed)
        audio=mixed
    elif demo:audio=P/'demo.m4a'
    else:print('Chưa có voice. Chỉ xuất bản nhạc và hiệu ứng.')
    if A.action=='preview':mux(audio,B/'preview.mp4')
    else:
        if demo or hasvoice:mux(audio,O/(prefix+'.mp4'))
        from PIL import Image
        f=B/'thumb.png'
        ff('-ss',str(S['thumb']/50),'-i',film,'-frames:v','1',f)
        thumbnail(Image.open(f))
    progress('done',percent=100,voice=hasvoice or demo)
def main():
    if A.action=='doctor':return doctor()
    if A.action=='voice':
        if (P/'timeline/voice.wav').exists() and not A.voice_dir and not A.single:
            raise ValueError('Đã có voice. Chọn --single hoặc --voice-dir để thay.')
        mode=sync(P,S,A.single,A.voice_dir,A.markers)
        print(mode,P/'timeline')
        return
    validate()
    compile_scene(K,P,B)
    if A.action in ('sheet','check'):
        (B/'frames').mkdir(exist_ok=True)
        sheet()
        return
    n=min(1500,S['frames']) if A.action=='preview' else S['frames']
    if A.action=='mix':
        film=B/'video_silent.mp4'
        verify(film,n,False)
    else:film=silent(n)
    if A.action!='silent':sound(n,film)
    else:progress('done',percent=100)
if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('action',choices=['doctor','voice','sheet','check','preview','silent','mix','final'])
    ap.add_argument('project',type=Path,nargs='?',default=K/'projects/01-cu-sut-90')
    ap.add_argument('--single',type=Path)
    ap.add_argument('--voice-dir',type=Path)
    ap.add_argument('--markers',type=Path)
    ap.add_argument('--height',type=int,choices=[720,1080],default=1080)
    ap.add_argument('--timeout',type=int,default=1200)
    ap.add_argument('--fresh',action='store_true')
    ap.add_argument('--all',action='store_true')
    A=ap.parse_args()
    P=A.project.resolve()
    if not (P/'story.json').is_file():ap.error('Cần thư mục chứa story.json')
    S=json.loads((P/'story.json').read_text(encoding='utf-8-sig'))
    demo=P==(K/'projects/01-cu-sut-90').resolve() and not (P/'scenes.js').exists()
    B=P/'build'
    O=P/'out'
    for d in (B,O):d.mkdir(exist_ok=True)
    js=B/'film.js'
    py=B/'town.py'
    try:main()
    except Exception as exc:
        progress('error',message=str(exc))
        raise
