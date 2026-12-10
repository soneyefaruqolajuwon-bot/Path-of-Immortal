"""Build vo/take_edit.mp3 from the recorded take: cut lines and drop in re-recorded ones, in pauses.

  python tools/make_take.py            # then: python tools/align_pauses.py vo/take_edit.mp3 --tempo 1.2

EDITS are (start, end, replacement) in seconds of the ORIGINAL take (1.0x). Each cut sits inside a pause, so the
voice never gets clipped. replacement is a file in vo/fix/ (None = just cut). A missing replacement keeps the
original audio for that span, so the video can be built before the re-records arrive.
"""
import os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__)); VO = os.path.join(HERE, "..", "vo"); FIX = os.path.join(VO, "fix")
SRC = os.path.join(VO, "take1.mp3")
EDITS = [
    (16.18, 18.72, "kilos.mp3"),      # "10 cents on every 100 kilos."  -> "...every hundred POUNDS." (quintal = ~46 kg = ~100 lb)
    (43.08, 45.53, "coast.mp3"),      # "Today, every mile of it is Chile." -> "...every mile of that COAST is Chile." (the Puna went to Argentina)
    (123.81, 128.69, "region.mp3"),   # "The land that was Bolivia's coast now digs up..." -> "The region around it now digs up..."
    (131.97, 136.45, None),           # "Escondida sits right in the middle of it": it sits south of the old 24°S border -> cut
    (173.44, 176.29, "ground.mp3"),   # "...pays a big share of them." -> "And the ground that still helps pay them."
]


def dur(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)


def main():
    parts, t, inputs = [], 0.0, [SRC]
    for s, e, rep in sorted(EDITS):
        if rep and not os.path.exists(os.path.join(FIX, rep)):
            continue                                   # not recorded yet: keep the original span
        parts.append(("src", t, s)); t = e
        if rep:
            inputs.append(os.path.join(FIX, rep)); parts.append(("rep", len(inputs) - 1, None))
    parts.append(("src", t, dur(SRC)))
    fc, labels = [], []
    for i, p in enumerate(parts):
        if p[0] == "src":
            fc.append(f"[0:a]atrim={p[1]:.3f}:{p[2]:.3f},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono,afade=t=in:d=0.012,afade=t=out:st={max(0, p[2] - p[1] - 0.012):.3f}:d=0.012[p{i}]")
        else:   # a re-record: trim its own leading/trailing silence, then pad 0.2 s each side so it sits in a natural pause
            fc.append(f"[{p[1]}:a]aformat=sample_rates=44100:channel_layouts=mono,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,adelay=200,apad=pad_dur=0.2[p{i}]")
        labels.append(f"[p{i}]")
    fc.append("".join(labels) + f"concat=n={len(labels)}:v=0:a=1,asetpts=N/SR/TB[out]")
    cmd = ["ffmpeg", "-v", "error", "-y"] + sum([["-i", x] for x in inputs], []) + ["-filter_complex", ";".join(fc), "-map", "[out]", "-b:a", "192k", os.path.join(VO, "take_edit.mp3")]
    subprocess.run(cmd, check=True)
    print("take_edit.mp3", round(dur(os.path.join(VO, "take_edit.mp3")), 2), "s;", sum(1 for p in parts if p[0] == "rep"), "re-records,", len(parts), "parts")


if __name__ == "__main__":
    main()
