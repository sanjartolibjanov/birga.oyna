#!/bin/bash
# Har qanday rels oxiriga profil havolasi sahnasini qo'shadi.
# Ishlatish: reels/yakun/qosh.sh kirish.mp4 chiqish.mp4
D=$(dirname "$0")
ffmpeg -v error -y -i "$1" -i "$D/end.mp4" -filter_complex \
 "[0:v]scale=1080:1920,fps=30,setsar=1[v0];[1:v]setsar=1[v1];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[a0];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
 -map "[v]" -map "[a]" -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$2"
