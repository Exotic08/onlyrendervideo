"""Render the original 11A1 2.5D PV instrumental cue.

The renderer is deterministic and streams its mix to avoid large RAM requirements.
The fixed composition clock is 48 kHz, stereo, and 160 seconds. The class can
replace this cue later without changing the current beat-map positions.
"""

from __future__ import annotations

import math
import os
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt


ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "public" / "audio" / "music.wav"
SCRATCH = ROOT / ".local" / "score"
RATE = 48_000
DURATION = 160
FRAMES = RATE * DURATION
SILENCE_START = RATE * 127
DROP_END = RATE * 128
BLOCK = 12_000
TARGET_PEAK = 10 ** (-7.0 / 20.0)

# Locally changing the groove and harmony gives each action force a different
# musical identity while returning to D major for the ending.
SECTIONS = [
    (0, 20, 94, "arrival", 0.55),
    (20, 28, 116, "ice", 0.70),
    (28, 48, 126, "advance", 0.90),
    (48, 66, 112, "shield", 0.82),
    (66, 86, 132, "flight", 0.94),
    (86, 106, 120, "clock", 0.88),
    (106, 118, 82, "crisis", 0.66),
    (118, 127, 110, "rally", 0.90),
    (128, 148, 142, "climax", 1.00),
    (148, 160, 96, "home", 0.76),
]

# D–A–Bm–G anchors a bright, slightly bittersweet winter key. During the fall,
# a C-natural chord briefly takes away the major lift.
CHORDS = (
    (38, "major"),  # D
    (33, "major"),  # A
    (35, "minor"),  # B minor
    (31, "major"),  # G
)
CHORD_INTERVALS = {
    "major": (0, 4, 7, 11, 14, 16),
    "minor": (0, 3, 7, 10, 14, 15),
    "dark": (0, 3, 7, 10, 13, 15),
}

# An original, gently irregular eight-note Christmas/bell figure, threaded
# through the score and reharmonised to return brightly in the final act.
MOTIF = (74, 78, 81, 83, 78, 74, 76, 81)
MOTIF_DUR = (0.32, 0.32, 0.48, 0.34, 0.34, 0.52, 0.28, 0.60)


def midi_hz(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def build_events() -> list[tuple]:
    """Build one deterministic list of (time, duration, MIDI, level, voice, pan)."""
    ev: list[tuple] = []

    def add(t: float, length: float, note: int, level: float, voice: str, pan: float = 0.0) -> None:
        in_silence = 127.0 <= t < 128.0
        if 0 <= t < DURATION and not in_silence and length > 0:
            ev.append((float(t), min(float(length), max(0.025, DURATION - float(t))), int(note), float(level), voice, float(np.clip(pan, -0.9, 0.9))))

    def pulse(t: float, section: str, power: float, beat_no: int, beat_len: float) -> None:
        if section in ("ice", "advance", "shield", "flight", "clock", "climax"):
            if beat_no % 2 == 0:
                add(t, 0.76 if section == "climax" else 0.50, 38 if section in ("advance", "climax") else 36, 0.26 * power, "kick", -0.03)
            else:
                add(t, 0.22, 50, 0.16 * power, "snare", 0.22)
            add(t + 0.5 * beat_len, 0.08, 78, 0.068 * power, "hat", (-1.0 if beat_no % 2 else 1.0) * 0.64)
            if beat_no % 4 == 3:
                add(t, 1.14 if section == "climax" else 0.90, 84, (0.13 if section == "climax" else 0.09) * power, "cymbal", 0.08)
        elif section in ("arrival", "home"):
            # Quiet frame drums keep the waltz-like opening and warm epilogue moving.
            if beat_no % 3 == 0:
                add(t, 0.48, 36, 0.15 * power, "kick", -0.05)
            if beat_no % 3 == 2:
                add(t, 0.20, 50, 0.075 * power, "snare", 0.15)
        elif section == "crisis":
            if beat_no % 4 == 0:
                add(t, 0.90, 33, 0.19 * power, "kick", 0.0)
            if beat_no % 6 == 3:
                add(t, 0.24, 52, 0.082 * power, "snare", 0.15)
        elif section == "rally":
            if beat_no % 2 == 0:
                add(t, 0.66, 36, 0.23 * power, "kick", 0.0)
            else:
                add(t, 0.20, 50, 0.13 * power, "snare", -0.14)

    events = []
    tempo_clock = 0.0
    bar_idx = 0
    motif_sections = {"arrival", "advance", "flight", "rally", "climax", "home"}

    for sec_start, sec_end, bpm, name, energy in SECTIONS:
        sec_len = sec_end - sec_start
        beat_len = 60.0 / bpm
        bar_len = 4 * beat_len
        # A long chord bed. The seventh and upper fifth open into a broad score
        # without masking the center voice-over band.
        bar_t = sec_start
        section_bar = 0
        while bar_t < sec_end - 0.015:
            chord_root, quality = CHORDS[bar_idx % 4]
            if name == "crisis":
                chord_root = (33, 38, 35, 31)[section_bar % 4]
                quality = "dark" if section_bar % 2 == 0 else "minor"
            ints = CHORD_INTERVALS[quality]
            pad_notes = (chord_root + 12, chord_root + 12 + ints[1], chord_root + 12 + ints[2], chord_root + 24 + ints[4])
            pad_dur = min(bar_len * (1.95 if name in ("arrival", "home", "crisis", "rally") else 1.12), sec_end - bar_t + 0.65)
            for i, midi in enumerate(pad_notes):
                add(bar_t + (0.025 * i), pad_dur, midi, energy * (0.075 if i < 3 else 0.041), "pad", (-0.44, -0.14, 0.19, 0.50)[i])

            # An independent legato upper-string counter-voice enters where it
            # reinforces a squad cue, then relaxes during the teacher's return.
            if name in ("advance", "flight", "climax", "rally") or (name == "clock" and section_bar % 2 == 0):
                top = chord_root + 36 + ints[1]
                line = (top, top + 2, top + 4, top + 7)
                for si, midi in enumerate(line):
                    st = bar_t + beat_len * (1 + si)
                    if st < sec_end and st < 127:
                        add(st, beat_len * (1.70 if name == "rally" else 0.90), midi, energy * 0.053, "string", (-0.24 if si % 2 == 0 else 0.28))

            # Warm piano-like inner voice: broken voicings make each squad
            # entrance clear while leaving a spacious center for narration.
            for pi, beat in enumerate((0.0, 1.5, 2.75)):
                st = bar_t + beat * beat_len
                if st < min(sec_end, 127):
                    nn = chord_root + 24 + ints[(pi + 1) % 4]
                    amp = energy * (0.095 if name in ("arrival", "home") else 0.064)
                    add(st, beat_len * (0.78 if name in ("arrival", "home") else 0.48), nn, amp, "piano", (-0.18 if pi == 0 else 0.22))

            # Root / fifth ostinato in different figures for each squad.
            beat_no = 0
            bt = bar_t
            while bt < min(bar_t + bar_len, sec_end, 127):
                q = bt - sec_start
                if name in ("flight", "advance", "clock", "climax"):
                    bass_note = chord_root + (0 if beat_no % 4 in (0, 2) else 7)
                    dur_b = beat_len * (0.72 if name == "clock" else 0.62)
                    bass_level = energy * (0.16 if name == "climax" else 0.14)
                elif name == "shield":
                    bass_note = chord_root + (0 if beat_no % 2 == 0 else 7)
                    dur_b = beat_len * 1.16
                    bass_level = energy * 0.12
                elif name == "rally":
                    bass_note = chord_root + (0 if beat_no % 2 == 0 else 7)
                    dur_b = beat_len * 1.25
                    bass_level = energy * 0.17
                else:
                    bass_note = chord_root
                    dur_b = beat_len * 1.48
                    bass_level = energy * (0.10 if name in ("arrival", "home") else 0.14)
                add(bt, dur_b, bass_note, bass_level, "bass", 0.04)
                pulse(bt, name, energy, int(round(q / beat_len)), beat_len)
                beat_no += 1
                bt += beat_len

            # Bell theme varies in rhythm as the story develops. Its octave and
            # harmonic setting remain distinctive across the five act changes.
            if name in motif_sections and (name != "flight" or section_bar % 2 == 0):
                initial = section_bar * 2
                for step in range(8):
                    if name == "climax":
                        rhythm = (0.40, 0.30, 0.36, 0.50, 0.35, 0.32, 0.36, 0.46)[step]
                        offset = (0, 1, 2, 3, 4, 5, 6, 7)[step] * beat_len * 0.60
                    else:
                        rhythm = beat_len * (0.52 if name in ("advance", "flight") else 0.34)
                        offset = step * beat_len * (0.55 if name in ("advance", "flight") else 0.48)
                    st = bar_t + offset
                    if st < sec_end - 0.10 and st < 127:
                        note = MOTIF[(initial + step) % len(MOTIF)]
                        if name == "climax" and step in (2, 6):
                            note += 2
                        level = energy * (0.15 if name in ("arrival", "home") else 0.105 if name == "flight" else 0.13)
                        add(st, max(0.15, rhythm), note, level, "bell", (-0.34, 0.28, 0.13, -0.23)[step % 4])

            bar_idx += 1
            section_bar += 1
            bar_t += bar_len

    # Slow time-rising synth strings and a low heartbeat during the setback,
    # then a single precise ramp into the full-second pre-climax music cut.
    for i in range(28):
        st = 118.35 + i * 0.295
        if st >= 127:
            continue
        n = 50 + (i % 4) * 7
        fade = min(1.0, max(0.10, (127 - st) / 3.0))
        add(st, max(0.09, 0.55 - (i * 0.011)), n + 24, 0.055 * (0.45 + i / 32) * fade, "riser", (-0.30 if i % 2 else 0.28))
        if i % 3 == 0:
            add(st, 0.26, 36, 0.14 * fade, "kick", 0.0)

    # One distinct full-ensemble impact at exactly 128.000 seconds. The
    # 127–128 interval itself contains no foreground or reverb samples.
    add(128.000, 1.24, 36, 0.46, "kick", -0.04)
    add(128.004, 0.92, 43, 0.23, "snare", 0.11)
    add(128.006, 1.26, 84, 0.19, "cymbal", -0.06)
    add(128.010, 0.62, 74, 0.38, "brass", -0.10)
    add(128.010, 0.62, 81, 0.32, "brass", 0.12)

    # A pair of low drum rolls and a 3-2-1 finish, resolved in a held D chord.
    for j in range(12):
        st = 147.12 + j * 0.068
        add(st, 0.16 - j * 0.006, (46 if j % 3 == 0 else 58), (0.085 + j * 0.008), "snare", (-0.24 if j % 2 else 0.24))
    for idx, st in enumerate((148.55, 149.55, 150.55)):
        add(st, 0.38, 38, (0.20, 0.24, 0.28)[idx], "kick", 0.0)
        add(st, 0.27, (62, 69, 74)[idx], 0.13 + idx * 0.035, "bell", -0.12 + idx * 0.12)

    # Final Christmas glow: exposed bell motif, warm, long-resolution chord and
    # restrained sleigh bells; a true ending, with no cut-off audio at 160 s.
    for i, note in enumerate((74, 78, 81, 83, 86, 83, 81, 78, 74)):
        st = 151.15 + i * 0.69
        add(st, 0.64, note, (0.13 if i % 4 == 0 else 0.095), "bell", -0.30 + (i % 4) * 0.19)
        if i % 2 == 0:
            add(st + 0.02, 0.54, 57 + (i % 4), 0.075, "piano", 0.22)
    # Resolve after the last figure rather than chopping the sustained final sonority.
    for note, pan, level in ((62, -0.36, 0.115), (66, -0.12, 0.090), (69, 0.14, 0.090), (74, 0.38, 0.060)):
        add(155.95, 4.10, note, level, "final", pan)
    add(156.00, 3.75, 50, 0.13, "bass", 0.02)
    add(156.05, 3.10, 86, 0.07, "bell", 0.30)

    # A dramatic music drop: every event and room return starts before this
    # 127–128 second range; samples in the range are explicitly cleared later.
    ev.extend(events)
    ev.sort(key=lambda item: item[0])
    return ev


# Set by the fixed section scheduler above; kept as a list so the helper that
# creates rhythmic subdivisions has no closure or global mutation requirements.
def make_noise() -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """A small, seeded, non-looping texture source for the drum/noise voices."""
    rng = np.random.default_rng(20261225)
    n = int(RATE * 1.5)
    white = rng.standard_normal(n).astype(np.float32)
    hat_sos = butter(2, 7400, btype="highpass", fs=RATE, output="sos")
    crash_sos = butter(2, 4000, btype="highpass", fs=RATE, output="sos")
    snare_sos = butter(2, (180, 7000), btype="bandpass", fs=RATE, output="sos")
    return tuple(sosfilt(sos, white).astype(np.float32) for sos in (hat_sos, crash_sos, snare_sos))


def render_voice(t: np.ndarray, event: tuple, noise: tuple[np.ndarray, ...], key: int) -> np.ndarray:
    start, length, midi, volume, patch, pan = event
    relative = t - start
    valid = (relative >= 0.0) & (relative < length)
    if not np.any(valid):
        return np.zeros((len(t), 2), dtype=np.float32)
    x = relative[valid]
    frequency = midi_hz(midi)
    if patch == "kick":
        # Short pitch-dropping, harmonically rich impact with controlled sub.
        phase = 2.0 * np.pi * ((frequency * 0.30) * x + (frequency * 0.72) * (1 - np.exp(-x * 21)) / 21)
        env = np.exp(-x * (3.9 if length > 0.7 else 6.0))
        mono = (np.sin(phase) + 0.20 * np.sin(phase * 2.03)) * env * volume
    elif patch in ("snare", "hat", "cymbal"):
        # Distinct, bandwidth-shaped, seeded and slightly varied noise bursts.
        src = noise[0] if patch == "hat" else noise[1] if patch == "cymbal" else noise[2]
        offset = (key * 769) % (len(src) - len(x) - 1)
        snd = src[offset : offset + len(x)]
        decay = 19.0 if patch == "hat" else 2.8 if patch == "cymbal" else 10.0
        if patch == "cymbal":
            decay = 3.2
        tone_f = 7000 if patch == "hat" else 3800 if patch == "cymbal" else 188
        tone = np.sin(2.0 * np.pi * tone_f * x) * np.exp(-x * (12 if patch != "cymbal" else 5.6))
        mono = volume * (snd * np.exp(-decay * x) * (0.75 if patch != "cymbal" else 0.55) + tone * (0.20 if patch != "cymbal" else 0.27))
    elif patch == "bell":
        partials = ((1, 1.0, 2.0), (2.756, 0.31, 3.1), (5.404, 0.17, 4.7), (8.933, 0.085, 6.5), (13.34, 0.045, 9.0))
        mono = np.zeros(len(x), dtype=np.float64)
        for ratio, strength, tau in partials:
            # Slightly inharmonic metal partials and individual decay times.
            mono += strength * np.exp(-x * tau) * np.sin(2.0 * np.pi * frequency * ratio * x + key * 0.21)
        mono *= volume
    else:
        vib_depth = 0.0012 if patch == "string" else 0.00045
        vib_rate = 5.15 if patch == "string" else 0.24
        phase = 2.0 * np.pi * frequency * (x + vib_depth * np.sin(2.0 * np.pi * vib_rate * x) / (2.0 * np.pi * vib_rate))
        if patch == "pad":
            attack = np.minimum(1.0, x / 0.46)
            release = np.minimum(1.0, np.maximum(0.0, (length - x) / 0.72))
            env = attack * release
            # Detuned saw-style partials give the chord bed width and a velvety edge.
            cents = (0.0, -5.0, 5.4)
            mono = np.zeros(len(x), dtype=np.float64)
            for detune in cents:
                ph = phase * (2 ** (detune / 1200))
                mono += (np.sin(ph) + 0.27 * np.sin(ph * 2.0 + 0.2) + 0.095 * np.sin(ph * 3.0 + 0.4)) / len(cents)
            mono *= env * volume
        elif patch in ("final", "string", "riser", "brass"):
            attack_time = 0.28 if patch == "final" else 0.12 if patch in ("string", "riser") else 0.032
            attack = np.minimum(1.0, x / attack_time)
            rel_time = (0.75 if patch in ("final", "string", "riser") else 0.30)
            env = attack * np.minimum(1.0, np.maximum(0.0, (length - x) / rel_time))
            mono = np.sin(phase) + 0.22 * np.sin(phase * 2.0) + 0.09 * np.sin(phase * 3.0)
            if patch == "brass":
                mono += 0.065 * np.sin(phase * 4.0)
            if patch == "riser":
                env *= np.minimum(1.0, x * 2.1)
                mono = np.sin(phase) + 0.18 * np.sin(phase * 2.0)
            mono *= env * volume
        elif patch == "bass":
            env = (1.0 - np.exp(-x * 50.0)) * np.exp(-x * 1.8)
            mono = (np.sin(phase) + 0.18 * np.sin(2.0 * phase)) * env * volume
        elif patch == "piano":
            env = (1.0 - np.exp(-x * 85.0)) * np.exp(-x * 3.2)
            mono = (np.sin(phase) + 0.28 * np.sin(2.0 * phase + 0.1) + 0.07 * np.sin(3.0 * phase + 0.24)) * env * volume
        else:
            env = (1.0 - np.exp(-x * 90.0)) * np.exp(-x * 4.2)
            mono = np.sin(phase) * env * volume
    out = np.zeros((len(t), 2), dtype=np.float32)
    # Constant-power pan law preserves level while separate performances spread
    # across the stereo image, leaving voice-over frequency space in the middle.
    out[valid, 0] = mono * np.float32(math.cos((pan + 1.0) * math.pi / 4))
    out[valid, 1] = mono * np.float32(math.sin((pan + 1.0) * math.pi / 4))
    return out


def room_and_master(raw_path: Path, output: Path) -> tuple[float, float]:
    """Spread the score with symmetric stereo reflections, master and write PCM16."""
    output.parent.mkdir(parents=True, exist_ok=True)
    delay_samples = (int(0.027 * RATE), int(0.043 * RATE), int(0.071 * RATE), int(0.111 * RATE), int(0.164 * RATE), int(0.242 * RATE), int(0.345 * RATE))
    coefficients = (0.095, 0.075, 0.060, 0.044, 0.031, 0.022, 0.013)
    max_delay = max(delay_samples)
    tail = np.zeros((max_delay + BLOCK, 2), dtype=np.float32)
    tail[:max_delay] = 0
    peak = 0.0
    squares = 0.0
    count = 0
    # Two passes let peak scaling be exact while keeping memory independent of
    # the 160-second duration. The 1 s drop remains exact digital zero.
    temp = SCRATCH / "master_stage.wav"
    with sf.SoundFile(raw_path, "r") as source, sf.SoundFile(temp, "w", samplerate=RATE, channels=2, subtype="FLOAT", format="WAV") as stage:
        cursor = 0
        while cursor < FRAMES:
            length = min(BLOCK, FRAMES - cursor)
            dry = source.read(length, dtype="float32", always_2d=True)
            joined = np.concatenate((tail[:max_delay], dry), axis=0)
            wet = dry * np.float32(0.80)
            for idx, (delay, coeff) in enumerate(zip(delay_samples, coefficients)):
                echo = joined[max_delay - delay : max_delay - delay + length]
                if idx % 2:
                    wet[:, 0] += echo[:, 1] * np.float32(coeff)
                    wet[:, 1] += echo[:, 0] * np.float32(coeff)
                else:
                    wet[:, 0] += echo[:, 0] * np.float32(coeff)
                    wet[:, 1] += echo[:, 1] * np.float32(coeff)
            tail[:max_delay] = joined[-max_delay:]
            if cursor < DROP_END and cursor + length > SILENCE_START:
                a = max(0, SILENCE_START - cursor)
                b = min(length, DROP_END - cursor)
                wet[a:b] = 0
            abs_peak = float(np.max(np.abs(wet))) if wet.size else 0.0
            peak = max(peak, abs_peak)
            squares += float(np.sum(wet.astype(np.float64) ** 2))
            count += wet.size
            stage.write(wet)
            cursor += length

    # Integrate the actual loudness across the project clock. A transparent
    # level-dependent curve raises the quiet winter beds while retaining large
    # impacts close to the -7 dBFS ceiling, leaving headroom for spoken VO.
    rms = math.sqrt(squares / max(1, count))
    master_curve = 0.68
    with sf.SoundFile(temp, "r") as source, sf.SoundFile(output, "w", samplerate=RATE, channels=2, subtype="PCM_16", format="WAV") as result:
        cursor = 0
        out_peak = 0.0
        out_squares = 0.0
        out_count = 0
        while cursor < FRAMES:
            length = min(BLOCK, FRAMES - cursor)
            data = source.read(length, dtype="float32", always_2d=True)
            magnitude = np.abs(data)
            data = np.sign(data) * (TARGET_PEAK * np.power(magnitude / max(peak, 1e-10), master_curve))
            if cursor < DROP_END and cursor + length > SILENCE_START:
                a = max(0, SILENCE_START - cursor)
                b = min(length, DROP_END - cursor)
                data[a:b] = 0
            if data.size:
                out_peak = max(out_peak, float(np.max(np.abs(data))))
                out_squares += float(np.sum(data.astype(np.float64) ** 2))
                out_count += data.size
            result.write(data)
            cursor += length
    return out_peak, math.sqrt(out_squares / max(1, out_count))


def render() -> None:
    SCRATCH.mkdir(parents=True, exist_ok=True)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    events = build_events()
    noise = make_noise()
    raw_path = SCRATCH / "raw.wav"
    t_offset = 0
    next_event = 0
    active: list[tuple] = []
    with sf.SoundFile(raw_path, "w", samplerate=RATE, channels=2, subtype="FLOAT", format="WAV") as out:
        while t_offset < FRAMES:
            n = min(BLOCK, FRAMES - t_offset)
            t0 = t_offset / RATE
            t1 = (t_offset + n) / RATE
            while next_event < len(events) and events[next_event][0] < t1:
                active.append((next_event, events[next_event]))
                next_event += 1
            active = [(event_id, e) for event_id, e in active if e[0] + e[1] > t0]
            ts = (t_offset + np.arange(n, dtype=np.float64)) / RATE
            mix = np.zeros((n, 2), dtype=np.float32)
            for event_id, event in active:
                mix += render_voice(ts, event, noise, event_id)
            # Slow/dark dip into the teacher's rescue beat, cut before the drop.
            if 124.6 <= t0 < 127.0:
                fade = np.clip((127.0 - ts) / 2.4, 0.0, 1.0) ** 1.35
                mix *= fade.astype(np.float32)[:, None]
            if t0 < DROP_END / RATE and t1 > SILENCE_START / RATE:
                a = max(0, SILENCE_START - t_offset)
                b = min(n, DROP_END - t_offset)
                if b > a:
                    mix[a:b] = 0
            out.write(mix)
            t_offset += n

    peak, rms = room_and_master(raw_path, OUTPUT)
    info = sf.info(str(OUTPUT))
    assert info.samplerate == RATE and info.channels == 2 and info.frames == FRAMES
    assert abs(info.duration - DURATION) < 1e-9
    with sf.SoundFile(OUTPUT, "r") as check:
        check.seek(SILENCE_START)
        gap = check.read(RATE, dtype="float32", always_2d=True)
        assert gap.shape == (RATE, 2) and float(np.max(np.abs(gap))) == 0.0
        check.seek(DROP_END)
        impact = check.read(2_400, dtype="float32", always_2d=True)
        assert float(np.max(np.abs(impact))) > 0.002, "The 128 s downbeat did not render."
    print(f"Rendered {OUTPUT.relative_to(ROOT)}")
    print(f"Events: {len(events)}")
    print(f"WAV: {info.frames} frames, {info.samplerate} Hz, {info.channels} channels, {info.subtype}")
    print(f"Peak: {20 * math.log10(max(peak, 1e-12)):.2f} dBFS")
    print(f"Integrated RMS: {20 * math.log10(max(rms, 1e-12)):.2f} dBFS (RMS estimate, not BS.1770 LUFS)")
    print("Drop: exactly 127.000–128.000 s digital zero; first impact at 128.000 s")


if __name__ == "__main__":
    render()
