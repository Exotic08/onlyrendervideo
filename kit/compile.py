from pathlib import Path
def compile_scene(kit,p,build):
    build.mkdir(exist_ok=True,parents=True)
    js=(kit/'src/film.js').read_text(encoding='utf-8')
    py=(kit/'src/town.py').read_text(encoding='utf-8')
    story=__import__('json').loads((p/'story.json').read_text(encoding='utf-8-sig'))
    duration=story['frames']/story['fps']
    if duration*story['fps']!=story['frames'] or story['fps']!=50:
        raise ValueError('Film cần khớp số khung và tốc độ 50 fps')
    js=js.replace('const W=1280,H=720, FPS=50, seconds=24, plane=',
                  f"const W=1280,H=720, FPS={story['fps']}, seconds={duration:g}, plane=")
    if (p/'scenes.js').is_file():
        # A project can override only scene() and sample(). Never modify the installed source.
        override=(p/'scenes.js').read_text(encoding='utf-8')
        # The camera and render passes share the same deterministic episode modules.
        if (p/'cast.js').is_file():
            override='\n'.join((p/f).read_text(encoding='utf8') for f in
                               ('cast.js','props.js','effects.js','acts.js'))+'\n'+override
        if 'function scene(' not in override:raise ValueError('Cần khai báo function scene()')
        js=js[:js.index('function scene(){')]+override+'\n'+js[js.index('function frame(i)'):]
        if 'function sample(' in override:
            js=js[:js.index('function sample(i){',js.index('function frame(i)'))]+js[js.index('const tmp=Buffer.alloc'):]
        else:
            js=js[:js.index('function sample(i){',js.index('function frame(i)'))]+'function sample(i){return [0]}\n'+js[js.index('const tmp=Buffer.alloc'):]
        js=js.replace('t<2.64?2.04:t>5.5&&t<6.88?2.08:t>20.88||t>=11.28&&t<13.56?1.62:t>8.39&&t<9.04?1.34:1.02',"(typeof focusV3==='function'?focusV3(t):1.36)")
        js=js.replace('t>=7.68&&t<8.4?.86:.92','.92')
        js=js.replace('if(near){\n box(-38,-44','if(near&&typeof showDial!=="undefined"&&showDial){\n box(-38,-44')
    if (p/'ground.py').exists():
        py=py[:py.index('ground(-18,-6,35,30')]+(p/'ground.py').read_text(encoding='utf-8')+'\n'+py[py.index('sun="""'):]
    js=js.replace("'frames/d'+s","require('path').join(process.env.V3_FRAMES || 'frames','d'+s)")
    (build/'film.js').write_text(js,encoding='utf-8')
    (build/'town.py').write_text(py,encoding='utf-8')
