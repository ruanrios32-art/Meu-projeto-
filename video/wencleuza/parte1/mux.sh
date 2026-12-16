#!/bin/sh
# junta vídeo mudo + vozes + música do usuário (sem a vinheta do TikTok) + efeitos + legendas
cd "$(dirname "$0")"
DUR=116.28
nice ffmpeg -y -loglevel error -i mudo-parte1.mp4 -i ../../../audio/wencleuza/parte1/trilha-voz-parte1.wav -i ../../../audio/musica/musica-fundo-longa.wav -i sfx-parte1.wav \
 -filter_complex "[0:v]scale=1920:1080:flags=lanczos,ass=legendas-parte1.ass[v];\
[1:a]aformat=channel_layouts=mono,asplit=3[vz][vk][vk2];\
[2:a]atrim=0:$DUR,asetpts=N/SR/TB,aformat=channel_layouts=mono,volume=0.16,afade=t=in:d=1.5,afade=t=out:st=$(echo "$DUR-3" | bc):d=3[m0];\
[m0][vk]sidechaincompress=threshold=0.03:ratio=3:attack=40:release=700[mu];\
[3:a]volume=0.9[s0];[s0][vk2]sidechaincompress=threshold=0.015:ratio=8:attack=30:release=700:makeup=1[sf];\
[vz][mu][sf]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aformat=channel_layouts=stereo[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 24 -threads 4 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t $DUR wencleuza-e-higlobento-parte1.mp4
