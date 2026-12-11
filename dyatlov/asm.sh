P=$1
N=$(ls $P/f | wc -l); T=$(python3 -c "print(round($N/30,3))")
ffmpeg -v error -y -framerate 30 -i $P/f/f%04d.jpg -i $P.mp3 -f lavfi -t $T -i "anoisesrc=c=brown:r=48000" -f lavfi -t $T -i "sine=f=55:r=48000" \
 -filter_complex "[0:v]scale=1080:1920,setsar=1,format=yuv420p[v];[1:a]adelay=150|150,loudnorm=I=-15:TP=-1.5,apad[vo];[2:a]lowpass=f=320,volume=0.22[n];[3:a]volume=0.05,tremolo=f=0.2:d=0.6[s];[n][s]amix=inputs=2:normalize=0,afade=t=in:d=1.5,afade=t=out:st=$(python3 -c "print($T-1.2)"):d=1.2[bg];[vo][bg]amix=inputs=2:duration=longest:normalize=0,atrim=0:$T,aresample=48000,aformat=channel_layouts=stereo[a]" \
 -map "[v]" -map "[a]" -r 30 -c:v libx264 -b:v 6M -maxrate 8M -bufsize 12M -preset medium -movflags +faststart -c:a aac -b:a 192k -t $T dyatlov-$P.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 dyatlov-$P.mp4; ffmpeg -nostats -i dyatlov-$P.mp4 -af ebur128 -f null - 2>&1 | grep -A1 Integrated | tail -1
