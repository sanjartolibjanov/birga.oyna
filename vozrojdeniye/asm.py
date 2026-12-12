import json, subprocess as sp
D = .15
VL = float(sp.check_output('ffprobe -v error -show_entries format=duration -of csv=p=0 v1.mp3', shell=True))
T = round(VL + D + .9, 3)
cuts = [(0, 'v01'), (6.5, 'v02'), (10.5, 'v03'), (15.5, 'v04'), (20.1, 'v05'), (23.2, 'v06'), (28.2, 'v07'), (33.3, 'v09'), (36.6, 'v08'), (38.7, 'v10')]
caps = json.load(open('caps.json'))
ins, fl, labels = [], [], []
for i, (t, n) in enumerate(cuts):
    s = 0 if i == 0 else t + D
    e = T if i == len(cuts) - 1 else cuts[i + 1][0] + D
    d = round(e - s, 3)
    L = float(sp.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 clips/{n}.mp4', shell=True))
    ins.append(f'-i clips/{n}.mp4')
    base = f'[{i}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,eq=contrast=1.06:saturation=.92'
    if d > L - .05:
        base += f',setpts=PTS*{d / (L - .05):.4f},minterpolate=fps=30:mi_mode=blend'
    else:
        base += ',fps=30'
    fl.append(f'{base},trim=0:{d},setpts=PTS-STARTPTS[s{i}]'); labels.append(f'[s{i}]')
n = len(cuts)
fl.append(''.join(labels) + f'concat=n={n}:v=1:a=0,format=yuva420p[vc]')
k = n
ins.append('-loop 1 -i ov/top.png'); fl.append(f'[{k}:v]format=rgba,fade=t=in:st=0:d=0.6:alpha=1[tp]'); fl.append(f'[vc][tp]overlay=0:0:shortest=1[x0]'); k += 1
cur = 'x0'
for j, (a, b, _) in enumerate(caps):
    ins.append(f'-loop 1 -t {T} -i ov/c{j:02d}.png')
    nx = f'x{j + 1}'; fl.append(f"[{cur}][{k}:v]overlay=0:0:enable='between(t,{a + D:.2f},{min(b + D, T):.2f})'[{nx}]"); cur = nx; k += 1
cs = 41.45 + D
ins.append(f'-loop 1 -t {T} -i ov/card.png')
fl.append(f"[{k}:v]format=rgba,fade=t=in:st={cs}:d=0.3:alpha=1[cd]"); fl.append(f"[{cur}][cd]overlay=0:0:enable='gte(t,{cs})',format=yuv420p,fade=t=in:st=0:d=0.4,fade=t=out:st={T - .5}:d=0.5[v]"); k += 1
ins.append('-i v1.mp3'); va = k; k += 1
ins.append(f'-f lavfi -t {T} -i anoisesrc=c=brown:r=48000'); nz = k; k += 1
ins.append(f'-f lavfi -t {T} -i sine=f=55:r=48000'); sn = k; k += 1
fl.append(f'[{va}:a]adelay=150|150,loudnorm=I=-15:TP=-1.5,apad[vo]')
fl.append(f'[{nz}:a]lowpass=f=320,volume=0.22[n];[{sn}:a]volume=0.05,tremolo=f=0.2:d=0.6[s]')
fl.append(f'[n][s]amix=inputs=2:normalize=0,afade=t=in:d=1.5,afade=t=out:st={T - 1.2}:d=1.2[bg]')
fl.append(f'[vo][bg]amix=inputs=2:duration=longest:normalize=0,atrim=0:{T},aresample=48000,aformat=channel_layouts=stereo[a]')
open('fc.txt','w').write(';'.join(fl))
cmd = f'ffmpeg -v error -y {" ".join(ins)} -filter_complex_script fc.txt -map "[v]" -map "[a]" -r 30 -c:v libx264 -b:v 7M -maxrate 9M -bufsize 14M -preset medium -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k -t {T} vozrojdeniye-1-qism.mp4'
r = sp.run(cmd, shell=True, capture_output=True, text=True); print(r.stderr[:1200]) if r.returncode else None
print(T)
