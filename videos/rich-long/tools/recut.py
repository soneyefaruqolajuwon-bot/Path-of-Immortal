"""Dec 9 fix pass: remove two factual errors from the voice without re-recording.

  python tools/render.py   # renders out/segments/silent.mp4 (visuals already patched)
  python tools/recut.py    # splices the voice, cuts the matching frames, remixes -> out/rich_long.mp4

1) Beat 01: drop "Bolivia's only door to the ocean." (Bolivia also had Cobija and other ports).
2) Beat 13: "the Mississippi, the St. Lawrence and the Columbia COMBINED"
          -> "the Mississippi and the St. Lawrence COMBINED" (safer flow comparison).
All times below are in real seconds (real == nominal for this timeline).
"""
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import render as RD  # noqa: E402

R, OUT, VO = RD.R, RD.OUT, RD.VO_DIR
SEG = os.path.join(OUT, "segments")
FIX = os.path.join(OUT, "fix"); os.makedirs(FIX, exist_ok=True)
D = RD.VO_DELAY


def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)


def splice(src, parts, dst):
    """Concatenate [start, end] pieces (clip-local seconds) with 8 ms edge fades."""
    ins, fl = [], []
    for i, (s, e) in enumerate(parts):
        fl.append(f"[0:a]atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,areverse,afade=t=in:d=0.008,areverse[p{i}]")
        ins.append(f"[p{i}]")
    fl.append("".join(ins) + f"concat=n={len(parts)}:v=0:a=1[o]")
    ff("-i", src, "-filter_complex", ";".join(fl), "-map", "[o]", "-c:a", "libmp3lame", "-b:a", "192k", dst)


# --- voice -------------------------------------------------------------------
v01 = os.path.join(FIX, "01.mp3"); splice(os.path.join(VO, "01.mp3"), [(0, 4.80), (6.92, 99)], v01)
v13 = os.path.join(FIX, "13.mp3")
splice(os.path.join(VO, "13.mp3"), [(0, 12.354), (13.104, 13.447), (12.496, 13.104), (13.963, 99)], v13)

C1 = (4.86, 6.98)                    # removed from the timeline (real s)
B13 = 206.66 + D                      # beat 13 voice start
K0 = B13 + 12.354                     # 219.074: keep video up to here...
KEEP = (13.447 - 13.104) + (13.104 - 12.496)   # ...then this much more ("and the" + "St. Lawrence")
C2 = (K0 + KEEP, B13 + 13.963)        # removed (incl. the old Columbia beat)
cuts = [C1, C2]
lost = sum(e - s for s, e in cuts)


def shift(t):
    for s, e in cuts:
        if s <= t < e: return None
    return t - sum(e - s for s, e in cuts if t >= e)


tl = RD.Timeline()
dur = tl.duration - lost
vo = []
for t, p in tl.vo_events():
    b = os.path.basename(p)[:2]
    vo.append((shift(t), {"01": v01, "13": v13}.get(b, p)))
RD._register_sfx()
sfx = [(shift(tl.to_real(t)), nm, pan) for t, nm, pan in RD.SFX_CUES]
sfx = [x for x in sfx if x[0] is not None]
wav = os.path.join(FIX, "mix.wav")
RD.AU.mix(dur, sfx, vo, lambda tr: RD.music_env(tl.nominal(tr)), wav, music_gain=0.14, sfx_duck=0.6)
loud = os.path.join(FIX, "mix_loud.wav")
ff("-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", loud)

# --- video -------------------------------------------------------------------
keep, t0 = [], 0.0
for s, e in cuts:
    keep.append((t0, s)); t0 = e
keep.append((t0, tl.duration))
parts = []
for i, (s, e) in enumerate(keep):
    p = os.path.join(FIX, f"part{i}.mp4"); parts.append(p)
    ff("-ss", f"{s:.4f}", "-i", os.path.join(SEG, "silent.mp4"), "-t", f"{e - s:.4f}", "-an", "-c:v", "libx264", "-crf", "18",
       "-preset", "veryfast", "-r", "30", p)
lst = os.path.join(FIX, "parts.txt"); open(lst, "w").writelines(f"file '{p}'\n" for p in parts)
final = os.path.join(OUT, "rich_long.mp4")
ff("-f", "concat", "-safe", "0", "-i", lst, "-i", loud, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "23",
   "-preset", "slow", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final)
print("wrote", final, f"{dur:.2f}s (cut {lost:.2f}s)")
