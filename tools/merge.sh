#!/usr/bin/env bash
# merge.sh <chunks_dir> <total_frames> <fps> <out.mp4>  — joins chunk_0.mp4, chunk_1.mp4 ... without re-encoding and checks the frame count.
set -euo pipefail
D="$1"; TOTAL="$2"; FPS="$3"; OUT="$4"
: > "$D/list.txt"
for f in $(ls "$D"/chunk_*.mp4 | sort -t_ -k2 -n); do echo "file '$(realpath "$f")'" >> "$D/list.txt"; done
ffmpeg -loglevel error -y -f concat -safe 0 -i "$D/list.txt" -c copy -movflags +faststart "$OUT"
GOT=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUT")
GOT=${GOT%%,*}
echo "frames: expected $TOTAL got $GOT at $FPS fps"
[ "$GOT" = "$TOTAL" ] || { echo "FRAME COUNT MISMATCH"; exit 1; }
