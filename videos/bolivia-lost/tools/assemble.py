"""Assemble the 5-minute take: the first take (vo/take_edit.mp3, with the 4 fixes) + the new lines, spliced in pauses.
python tools/assemble.py   ->  vo/take_full.mp3, then: python tools/align_pauses.py vo/take_full.mp3 && python tools/set_beats.py"""
import os, subprocess
VO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "vo")
O, N, T, Q = os.path.join(VO, "take_edit.mp3"), os.path.join(VO, "fix", "new15.mp3"), os.path.join(VO, "fix", "two.mp3"), os.path.join(VO, "fix", "sowhat.mp3")
PIECES = [   # (file, from, to) in that file's own seconds; every cut sits inside a pause
    (O, 0.00, 4.80),        # Bolivia has a navy… no ocean
    (O, 24.55, 29.10),      # Today, Chile is more than four times richer…
    (T, 0.00, 4.45),        # Same continent. Same mountains. Same Spanish past.   (the question after it is cut)
    (O, 4.85, 24.55),       # February 14th, 1879 … walking off the ships
    (N, 0.00, 2.52),        # And nobody fires a single shot.
    (O, 29.15, 33.20),      # Ask what Bolivia lost that day… a beach.
    (N, 2.55, 7.64),        # But Bolivia lost a lot more than sand…
    (O, 34.98, 52.05),      # Start with the map … driest non-polar desert on Earth
    (N, 7.64, 125.30),      # So why fight a war… barely Bolivian… Abaroa… Huáscar… Daza
    (O, 52.03, 84.58),      # But a coast is a door … Armies needed it for gunpowder.
    (N, 125.30, 131.42),    # To be fair, the richest beds weren't even Bolivia's…
    (O, 84.60, 121.08),     # After the war, Chile taxed … collapse … copper … 1915 … used to be Bolivian.
    (N, 131.42, 143.36),    # That town is Calama… Guggenheims… unanimous.
    (O, 121.10, 138.38),    # Today that pit … biggest copper producer … 2% / 13%
    (N, 143.36, 202.76),    # great-grandson … lithium … 1975
    (O, 149.96, 160.02),    # In 2013 … 12 votes to 3.
    (O, 147.08, 149.96),    # Remember that navy? It still patrols a lake.
    (Q, 0.00, 3.24),        # So what did Bolivia lose that February morning?   (re-recorded: the first take was half-whispered)
    (O, 163.10, 166.65),    # Not a beach. It lost its door to the world.
    (N, 202.76, 206.86),    # A share of the desert whose tax once paid Chile's bills.
    (O, 169.30, 171.75),    # And the ground that still helps pay them.
    (N, 206.86, 210.13),    # And the salt flat behind all of Chile's lithium.
    (O, 171.76, 178.32),    # Chile's own choices … lithium deposits.
    (T, 7.82, 23.72),       # So why are some countries rich… The third is still up to Bolivia.
    (N, 210.13, 215.95),    # But every March 23rd, the day Abaroa died…
    (O, 181.36, 183.60),    # this is what they're marching for.
]
GAP = 0.12
ins = [O, N, T, Q]; fc, lab = [], []
for i, (f, a, b) in enumerate(PIECES):
    fc.append(f"[{ins.index(f)}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono,volume={-1.3 if f == N else (-0.4 if f == T else (-1.0 if f == Q else 0))}dB,afade=t=in:d=0.015,areverse,afade=t=in:d=0.03,areverse,apad=pad_dur={GAP}[p{i}]"); lab.append(f"[p{i}]")
fc.append("".join(lab) + f"concat=n={len(lab)}:v=0:a=1,asetpts=N/SR/TB[out]")
out = os.path.join(VO, "take_full.mp3")
subprocess.run(["ffmpeg", "-v", "error", "-y"] + sum([["-i", x] for x in ins], []) + ["-filter_complex", ";".join(fc), "-map", "[out]", "-b:a", "192k", out], check=True)
print("take_full.mp3", subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip(), "s")
