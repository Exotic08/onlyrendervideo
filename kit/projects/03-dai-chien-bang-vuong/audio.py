"""Original stereo score and foley for the 11A1 winter film.

Run via studio.py mix. The project contains all cues in story.json. This file
needs only NumPy and FFmpeg and never reads the audio of another episode.
"""
import json
import math
import subprocess
from functools import lru_cache
from pathlib import Path

import numpy as np


ROOT = Path(__file__).resolve().parent
BUILD = ROOT / "build"
BUILD.mkdir(exist_ok=True)
STORY = json.loads((ROOT / "story.json").read_text(encoding="utf-8-sig"))
RATE = 24000
SECONDS = STORY["frames"] / 50
N = round(SECONDS * RATE)
TAU = 2 * math.pi
sin = np.sin
rng = np.random.default_rng(111224)
score = np.zeros((N, 2), np.float32)
foley = np.zeros_like(score)


def place(track, start, signal, gain, pan=0):
    idx = round(RATE * start)
    left, right = max(0, idx), min(N, idx + len(signal))
    if left >= right:
        return
    mono = signal[left-idx:right-idx] * gain
    angle = .25 * math.pi * (1 + pan)
    track[left:right, 0] += math.cos(angle) * mono
    track[left:right, 1] += math.sin(angle) * mono


def clock(duration):
    return np.arange(round(RATE * duration)) / RATE


def window(t, attack, release, decay=0):
    up = np.minimum(t / attack, 1.)
    down = np.minimum((t[-1] - t) / release, 1.)
    return (np.sin(.25 * TAU * up) * np.sin(.25 * TAU * down))**2 * np.exp(-decay * t)


def breath(length, center, width):
    # Soft filtered air. The band moves from boots in snow to high sleigh bells.
    n = round(length * RATE)
    src = rng.standard_normal(n)
    freqs = np.fft.rfftfreq(n, d=1/RATE)
    mask = np.exp(-.5*((freqs-center)/width)**2) * np.minimum(freqs/85, 1.)
    filtered = np.fft.irfft(np.fft.rfft(src)*mask, n=n)
    return filtered / (3.1 * np.std(filtered))


def hz(pitch):
    return 440 * 2**((pitch - 69) / 12)


@lru_cache(maxsize=160)
def instrument(kind, pitch, duration):
    # Small repeated articulations use cached tables. Bows and key strikes have
    # distinct partials, tuning drift, and different attack and release times.
    t = clock(duration)
    f = hz(pitch)
    ph = TAU * f * t
    if kind == "bow":
        tone = np.zeros_like(t)
        for detune, rate, phase in [(-.0023, 4.88, 2.), (.0018, 5.31, 4.3), (.0002, 5.6, 0.)]:
            arg = ph*(1+detune)+.15*sin(TAU*rate*t+phase)+.09*sin(11*t+phase)+phase
            tone += .34*sin(arg) + .084*sin(2*arg) + .036*sin(3*arg+.6) + .013*sin(5*arg+.3)
        tone *= window(t, min(.36, duration*.28), .42) * (.88+.11*sin(5*t))
    elif kind in ("cello", "tremolo"):
        arg = ph + .48 * (1 - np.exp(-t*37)) + .047*sin(34*t)
        tone = sin(arg) + .38*sin(2*arg+.35) + .20*sin(3*arg+.95) + .067*sin(4*arg)
        if kind == "tremolo":
            tone *= window(t, .013, .066, 3.6)
        else:
            tone *= window(t, .038, .19, .62)
    elif kind == "harp":
        # A short picking transient followed by two lightly detuned strings.
        tone = (.67*sin(ph) + .31*sin(ph*1.003+.06)
                + np.exp(-t*4)*(.45*sin(ph*2.002) + .20*sin(ph*3.005))
                + .07*sin(ph*5.013)*np.exp(-t*17))
        tone *= window(t, .004, .18, 2.4)
    elif kind == "bell":
        tone = (sin(ph) + .31*sin(ph*2.005+.13)*np.exp(-t*1.25)
                + .19*sin(ph*2.78+.7)*np.exp(-t*4) + .07*sin(ph*4.17)*np.exp(-t*8))
        tone *= window(t, .0045, .29, 1.85)
    elif kind == "horn":
        arg = ph + .32*(np.exp(-t*28)-1) + .08*sin(30*t)
        swell = window(t, .12, .18, .29)
        tone = (sin(arg) + swell*(.45*sin(2*arg)+.26*sin(3*arg)+.10*sin(4*arg))) * swell
    else:
        raise ValueError(kind)
    return tone.astype(np.float32)


def note(sec, kind, pitch, length, level, pan=0):
    place(score, sec, instrument(kind, pitch, round(length, 3)), level, pan)


def drum(at, weight, tone=65, pan=0):
    t = clock(.69)
    phase = TAU * (tone*t + 1.61*(1-np.exp(-54*t)))
    head = sin(phase)+.32*sin(phase*1.613)+.19*sin(phase*2.34)
    tap = breath(.69, 410, 390) * np.exp(-t*23)
    place(score, at, (head + .64*tap)*window(t, .002, .12, 7.8), weight, pan)


def jingle(at, weight, pan):
    t = clock(.24)
    for dt in (0, .036):
        offset = rng.uniform(.96, 1.04)
        sound = sum(.22*sin(TAU*f*offset*t) for f in [1336, 2061, 2974, 4127, 5491, 7204])
        sound += .85*breath(.24, 5300, 1900)*np.exp(-t*32)
        place(score, at+dt, sound*window(t,.002,.08,21), weight, pan)


def swell(track, at, dur, power, freq=1300, pan=0):
    t = clock(dur)
    noise = breath(dur, freq, freq*.62)
    place(track, at-dur, noise*window(t,dur*.98,.035), power, pan)


def hall(track, amount):
    # Early stereo reflections followed by a receding series of crossed echoes.
    for delay, level in [(.033, .27), (.067, .18), (.127, .11), (.231, .085), (.33, .055), (.48, .036)]:
        for channel in (0, 1):
            d = round(RATE * (delay + channel*.0068))
            track[d:,channel] += amount * level * track[:-d,1-channel]


# Each voicing contains a bass, the inner strings and the top of a five-note
# harp shape. E minor gives way to G major as the answer to the bell returns.
VOICINGS = {
    "e": (40, 47, 55, 59, 64, 66),
    "eC": (36, 43, 55, 59, 64, 67),
    "c": (36, 43, 52, 55, 62, 64),
    "a": (33, 45, 52, 57, 60, 64),
    "A": (33, 45, 52, 57, 61, 67),
    "D": (38, 45, 54, 57, 62, 64),
    "Ds": (38, 45, 55, 57, 62, 67),
    "g": (43, 50, 55, 59, 62, 69),
    "b": (35, 47, 54, 59, 62, 66),
    "B": (35, 47, 54, 57, 63, 66),
    "F": (42, 49, 54, 60, 63, 69),
    "G": (31, 43, 55, 59, 62, 67),
}


def strings(at, chord, sec, amp):
    # A small offset between desks keeps the chord change from sounding gated.
    for j, idx in enumerate([1, 2, 3, 4]):
        note(at+.018*j, "bow", chord[idx], sec+.29, amp*[1.15,1,.85,.76][j],
             [-.28, .43, -.52, .23][j])


def tune(start, bpm, inst, phrase, gain, pan=0):
    beat = 60/bpm
    for offset, pitch, length, accent in phrase:
        note(start + beat*offset, inst, pitch, length*beat, gain*accent, pan)


def opening(first, changes):
    # Two widely separated celesta calls. Only the second receives an answer.
    for j, name in enumerate(changes):
        at = first + j*2.5
        chord = VOICINGS[name]
        strings(at, chord, 2.5, .052 if j < 4 else .079)
        note(at, "cello", chord[0], 2.55, .09)
        for k, idx in enumerate([2, 4, 5, 3] if j < 4 else [1, 2, 1, 3]):
            note(at + k*.625, "harp", chord[idx], 1.1, .059, (-1)**k*.28)
        if j >= 4:
            drum(at, .20, 56)
            drum(at+1.88, .08, 80, .23)
            if j % 2 == 1:
                swell(score, at+2.5, 1.4, .092)
    tune(first+.39, 96, "bell", [
        (0, 76, 3, 1), (1.5, 71, 2, .73), (2, 78, 3, .85),
        (4.5, 79, 4, .62), (8, 76, 2, .83), (9.5, 71, 2, .71),
        (10, 74, 2, .89), (12.5, 69, 2.6, .7), (13, 71, 3, .95)
    ], .075, .1)


def pursuit(start, changes, mode):
    # Twelve beats per shot. The fast ostinato alternates with half-time
    # sections to leave room for slapstick and the sound of cracking ice.
    beat = 5/12
    for j, name in enumerate(changes):
        at = start + j*4*beat
        chord = VOICINGS[name]
        urgency = (.82, .91, 1.09, 1.13)[mode]
        comic = mode == 1 and j % 6 in (3,4)
        if not comic:
            strings(at, chord, beat*4, .064*urgency)
        for pos, idx, strength in [(0,0,1),(1.5,1,.76),(2,0,.79),(3.5,1,.54)]:
            note(at+pos*beat, "tremolo", chord[idx], .39, .154*strength)
        if comic:
            for k, idx in enumerate([1, 3, 2, 4]):
                note(at+k*beat, "harp", chord[idx]+12, .46, .10, .21*(-1)**k)
            jingle(at+3*beat, .09, -.32)
            continue
        orders = [[2,1,2,4,3,1,4,3],[1,3,2,4,3,5,3,2],
                  [2,3,5,4,2,4,3,1],[2,3,4,3,5,4,3,2]]
        for k, idx in enumerate(orders[mode]):
            amp = .079*(1 if k in (0,3,4,7) else .6)
            note(at+k*beat*.5 + rng.uniform(0,.009), "harp", chord[idx],
                 .57, amp, .32*(-1)**k)
        for k, strength in [(0, .22), (2, .16), (2.75, .082)]:
            drum(at + k*beat, strength*urgency, 60 if k == 0 else 90)
        if j % 3 == 2:
            for k, strength in enumerate([.10,.085,.14]):
                drum(at + (3 + k/3)*beat, strength, 127-k*22, .23-.22*k)
        if j % 6 == 5:
            swell(score, at+beat*4, .91, .093, 2400)
        if mode in (2,3):
            jingle(at+1.5*beat,.050,.47)
            jingle(at+3.0*beat,.041,-.5)
        if j % 3 == 0:
            top = chord[4]
            tune(at, 144, "horn", [(0,top,1.6,.89),(1.5,chord[3],.83,.78),
                                    (2,chord[5],2.2,1)], .070, -.28)
        elif j % 3 == 1:
            note(at, "horn", chord[4], beat*3.8, .061, -.18)
        if j%6 in (2,4):
            # The ringing note cuts through the string texture at the turns.
            note(at + 2.5*beat, "bell", chord[4]+12, 1.62, .052, .23)


def stillness(first, changes):
    # Unmeasured spaces between the harp notes.
    for j, name in enumerate(changes):
        at = first + 2.5*j
        chord = VOICINGS[name]
        gain = .042 + .051*(j/(len(changes)-1))**2
        strings(at, chord, 2.52, gain)
        note(at, "cello", chord[0], 2.55, .089)
        for delay, idx, level in [(0,2,1),(.24,3,.79),(.77,5,.87),(1.88,4,.63)]:
            note(at+delay, "harp", chord[idx], 1.65, gain*level, -.2+.1*idx)
        if j >= len(changes)-4:
            note(at, "horn", chord[4], 2.65, .069, -.23)
            for k in range(6):
                drum(at + k*5/12, (.033+.012*k)*(2 if k%3 == 0 else 1), 74+k*7)
    swell(score, first+2.5*len(changes), 2.59, .138, 1660)


def home(first, changes):
    # A bouncing 6/8 return. The celesta hands the answer to the horn.
    for j, name in enumerate(changes):
        at = first + j*2.5
        chord = VOICINGS[name]
        last = j == len(changes)-1
        strings(at, chord, 2.45, .089)
        note(at, "cello", chord[0], 2.25 if last else 1.11, .16)
        if last:
            note(at+.12, "bell", chord[5]+12, 2.33, .079, .12)
            note(at, "horn", chord[3], 2.1, .077, -.18)
            break
        note(at+1.25, "cello", chord[1], .82, .142)
        for k, idx in enumerate([2,3,4,3,5,4]):
            note(at + 5*k/12, "harp", chord[idx], .84, .093, .31*(-1)**k)
            jingle(at + 5*k/12, .102 if k%3 == 0 else .054, -.37 if k<3 else .38)
        drum(at,.165,71)
        drum(at+1.25,.114,85)
        if j%2 == 0:
            tune(at, 144, "bell", [(0,chord[4]+12,3,1),(1.5,chord[3]+12,3,.76),
                  (2,chord[5]+12,3,.91),(4,chord[4]+12,3,.75)],.071,.21)
        else:
            tune(at, 144, "horn", [(0,chord[4],3,1),(3,chord[2],1.5,.89),
                  (4,chord[3],2.6,.86)],.081,-.21)


def fx(at, name, index):
    """Synthesize each action independently at the exact story timestamp."""
    pan = rng.uniform(-.25,.25)
    def play(sound, level, delay=0, side=pan):
        place(foley, at+delay, sound, level, side)

    if name in ("knock", "tick", "gear", "shutter"):
        # Wooden clock escapement, glass cage, ratchet and a camera's double click.
        f, count, amp, ring = {
            "tick": (850 if index%2 else 1120, 1,.19,.11),
            "knock": (368, 1, .32, .27),
            "gear": (475, 6, .17, .12),
            "shutter": (740, 2, .29, .134),
        }[name]
        for j in range(count):
            t = clock(ring)
            phase = TAU*f*rng.uniform(.92,1.06)*t
            key = sin(phase)+.43*sin(phase*2.73)+.27*sin(phase*4.31)
            transient = breath(ring, 1700, 1820)*np.exp(-t*61)
            strike = (key+transient)*window(t,.0015,.04,6/ring)
            play(strike, amp, .081*j)
            if name == "knock":
                play(instrument("bell",78,.45),.033,.003,-.13)
            if name == "shutter":
                play(breath(ring,3300,1300)*window(t,.004,.052,29), .34, .081*j)
        if name == "gear":
            t = clock(.61)
            play(sin(TAU*(213*t-83*t*t))*window(t,.06,.12),.069)
    elif name == "step":
        t = clock(.32)
        boot = sin(TAU*(93*t+1.2*(1-np.exp(-70*t))))*window(t,.008,.06,22)
        play(boot,.28)
        play(breath(.32,580,405)*window(t,.005,.14,16),.37,.006)
        play(breath(.32,2700,1700)*window(t,.01,.14,19),.146,.028)
    elif name in ("wind","slide","whoosh","drone"):
        secs, center, gain, lead = {
            "wind": (2.1, 390,.24,.06), "slide": (1.28,1850,.168,.035),
            "whoosh": (.48, 680,.36,.14), "drone": (1.77,370,.14,.08),
        }[name]
        t = clock(secs)
        for j in range(3):
            dt = secs*j*.15 - lead
            envelope = window(t,.32*secs,.59*secs,1.3/secs)
            sound = breath(secs,center*(1.22-j*.33),center*.42)*envelope
            play(sound,gain,dt,(-.5+.5*j)*(-1)**index)
        if name == "drone":
            blade = sin(TAU*(196*t+12*sin(t*2.26))) * (.53+.29*sin(TAU*26*t))
            play(blade*window(t,.24,.5),.102)
        if name == "slide":
            play(sin(TAU*(752*t-170*t*t))*window(t,.11,.5,1.8),.063)
    elif name in ("impact","boom","firework","pop"):
        duration, f, strength = {
            "impact":(.56,88,.38), "boom":(1.87,53,.49),
            "firework":(1.14,85,.42), "pop":(.24,274,.23),
        }[name]
        t = clock(duration)
        curve = TAU*(f*t + 2.41*(1-np.exp(-86*t)))
        bass = sin(curve)+.28*sin(1.5*curve)
        hit = bass + .61*breath(duration,231,178)
        play(hit*window(t,.003,.14,6/duration),strength)
        play(breath(duration,1270,930)*window(t,.0018,.1,19),.31)
        if name == "firework":
            air = clock(.44)
            play(sin(TAU*(430*air+740*air**2))*window(air,.21,.047),.089,-.43)
            for j in range(24):
                spark = breath(.098, 2850,1810)*window(clock(.098),.0012,.062,46)
                play(spark, rng.uniform(.064,.145), .178+.76*rng.random(), rng.uniform(-.9,.9))
    elif name in ("ice","shield","zap"):
        t = clock(.55)
        if name == "ice":
            play(breath(.55,1650,1430)*window(t,.002,.17,19),.33)
            play(breath(.55,280,190)*window(t,.002,.17,15),.30)
            for j in range(11):
                frequency = rng.uniform(840,3230)
                chip = sin(TAU*frequency*t)+.24*sin(TAU*frequency*1.63*t)
                play(chip*window(t,.001,.117,19+j), rng.uniform(.039,.102),
                     .0029*j*j, rng.uniform(-.64,.64))
        if name == "shield":
            for pitch in (52,59,66,71):
                play(instrument("bell",pitch,1.7),.091,0)
            swell(foley, at, .254, .18, 2430)
        if name == "zap":
            zap = sin(TAU*(175*t + 61*(1-np.exp(-20*t))))
            play((zap+breath(.55,1170,1020))*window(t,.002,.12,8),.205)
            play(zap*window(t,.002,.14,11),.081,.16,-pan)
    elif name in ("magic","bell"):
        if name == "bell":
            pitch = 55 if 157 <= at < 158 else 62 if 158 <= at < 160 else 71
            tail = 3.0 if pitch < 70 else 1.7
            t = clock(tail)
            low = sin(TAU*hz(pitch)*t)*window(t,.011,.48,.86)
            play(instrument("bell", pitch+12, tail),.114)
            play(low,.138 if pitch < 70 else .072)
        else:
            pitches = (71,76,79,83) if at<155 else (71,74,79,86)
            for j, pitch in enumerate(pitches):
                play(instrument("bell",pitch,.96),.075-.007*j, j*.078, -.34+j*.18)
            swell(foley, at+.19, .317, .09, 2630)
    else:
        raise ValueError((at,name))


def dynamics():
    hall(score,.89)
    hall(foley,.52)
    # Duck gently before each recorded line, then let the accompaniment swell.
    sync = ROOT / "timeline/timeline.json"
    timing = json.loads(sync.read_text(encoding="utf8")) if sync.exists() else STORY
    lift = np.ones(N, np.float32)
    for a,b,_ in timing["lines"]:
        lo, hi = round(RATE*a), round(RATE*b)
        lift[lo:hi] = 0
        for start, end, backwards in [(max(0,lo-round(.18*RATE)),lo,True),
                                      (hi,min(N,hi+round(.4*RATE)),False)]:
            u = np.linspace(0,1,end-start)
            if backwards:
                u = 1-u
            lift[start:end] = np.minimum(lift[start:end],u*u*(3-2*u))
    score[:] *= (.77+.28*lift)[:,None]
    foley[:] *= (.90+.1*lift)[:,None]

    # The clock hand and the teacher's three taps are exposed in the break.
    for a,b in STORY["mute"]:
        lo, hi = round(RATE*a), round(RATE*b)
        score[lo:hi] = 0
        ramp = np.sin(np.linspace(0, np.pi/2, round(.3*RATE)))**2
        score[lo-len(ramp):lo] *= ramp[::-1,None]
        score[hi:hi+len(ramp)] *= ramp[:,None]
        assert not score[lo:hi].any()
    for track in (score,foley):
        fade = round(.62*RATE)
        track[-fade:] *= np.cos(np.linspace(0,np.pi/2,fade))[:,None]**2
        assert np.isfinite(track).all() and np.any(track)


def write_stems():
    # Match the stems with one linear gain. Keep headroom for interpolation
    # and for the full-level sum going into the kit's first loudness pass.
    peak = max(abs(track).max() for track in [score, foley, score+foley])
    for label, track in [("music",score),("fx",foley)]:
        pcm = track*(.75/peak)
        subprocess.run(["ffmpeg","-v","error","-nostdin","-y","-f","f32le",
                        "-ar",str(RATE),"-ac","2","-i","pipe:0","-ar","48000",
                        "-c:a","pcm_s16le",BUILD / (label+".wav")],
                       input=pcm.astype("<f4").tobytes(),check=True)
        print(f"{label} {SECONDS}s, stereo, 48kHz, peak {20*np.log10(np.max(abs(pcm))):.2f} dBFS")


if __name__ == "__main__":
    opening(0, "e eC g Ds e a F B".split())
    pursuit(20, "e eC a B e D c D g b c a e F B".split(),0)
    pursuit(45, "e eC g D c B e D c a b eC a F B".split(),1)
    pursuit(70, "g D c g b e a D g D e b c F B".split(),2)
    pursuit(95, "e B eC a F B e a D g c a b F B".split(),3)
    strings(120, VOICINGS["F"], 2.33,.055)
    note(122.40, "cello", 35, 2.51,.14)
    note(134.18, "bell", 71, 2.3,.049)
    stillness(135, "e eC g D a c Ds D".split())
    home(155, "g D eC Ds g b c a D G".split())
    for i, (sec, name) in enumerate(STORY["effects"]):
        fx(sec, name, i)
    print(f"Played {len(STORY['effects'])} action cues")
    dynamics()
    write_stems()
