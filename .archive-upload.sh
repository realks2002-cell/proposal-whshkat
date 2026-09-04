#!/bin/bash
SRC="/Volumes/ARCHIVE"
DST="$HOME/Library/CloudStorage/GoogleDrive-realks2002@gmail.com/내 드라이브/ARCHIVE"
LOG="$HOME/Desktop/Task/Proposal/.archive-upload.log"
MIN_FREE_GB=12

free_gb() { df -g /System/Volumes/Data | tail -1 | awk '{print $4}'; }
log() { echo "$(date '+%m-%d %H:%M:%S') $*" >> "$LOG"; }

[ -d "$SRC" ] || { log "!! ARCHIVE 미연결 — 중단"; exit 1; }
mkdir -p "$DST" || exit 1

LIST=$(mktemp)
find "$SRC/기타" "$SRC/동영상" "$SRC/사진" "$SRC/Music" -type f \
  ! -name ".DS_Store" ! -name "._*" -print0 2>/dev/null > "$LIST"

TOTAL=$(tr -dc '\0' < "$LIST" | wc -c | tr -d ' ')
log "=== 시작: 대상 ${TOTAL}개 파일 / 여유 $(free_gb)GB ==="

n=0; up=0; sk=0; upbytes=0
while IFS= read -r -d '' f; do
  n=$((n+1))
  rel="${f#$SRC/}"
  out="$DST/$rel"
  ssz=$(stat -f%z "$f" 2>/dev/null)

  if [ -f "$out" ]; then
    dsz=$(stat -f%z "$out" 2>/dev/null)
    if [ "$ssz" = "$dsz" ]; then sk=$((sk+1)); continue; fi
  fi

  while [ "$(free_gb)" -lt "$MIN_FREE_GB" ]; do
    log "[대기] 여유 $(free_gb)GB — Drive 업로드 대기"
    sleep 60
  done

  mkdir -p "$(dirname "$out")" 2>/dev/null
  if cp "$f" "$out" 2>/dev/null; then
    up=$((up+1)); upbytes=$((upbytes+ssz))
    [ $((up % 25)) -eq 0 ] && log "[$n/$TOTAL] 업로드 $up · 건너뜀 $sk · $((upbytes/1073741824))GB · 여유 $(free_gb)GB"
  else
    log "!! 실패: $rel"
  fi
done < "$LIST"

rm -f "$LIST"
log "=== 완료: 업로드 $up · 건너뜀 $sk · 총 $((upbytes/1073741824))GB ==="
