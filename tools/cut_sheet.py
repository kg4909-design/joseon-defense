#!/usr/bin/env python3
"""엔딩 그림 시트(여러 장면이 한 장에 격자로 모인 그림)를 잘라 art/end/ 에 webp로 저장해요.
사용: python3 tools/cut_sheet.py 시트.png --cols 2 --rows 2 --prefix c0 [--start 1] [--trim 0.01]
 - 장면 순서는 왼쪽→오른쪽, 위→아래. 파일 이름: {prefix}_{번호}.webp (예: c0_1.webp)
 - --trim: 칸 가장자리를 비율만큼 깎아 경계선·여백을 없애요 (기본 0.01 = 1%)
 - 한 칸의 가로가 960px 미만이면 화면에서 흐릿할 수 있다고 알려 줘요."""
import argparse, os
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('sheet'); ap.add_argument('--cols', type=int, required=True); ap.add_argument('--rows', type=int, required=True)
ap.add_argument('--prefix', required=True); ap.add_argument('--start', type=int, default=1)
ap.add_argument('--trim', type=float, default=0.01); ap.add_argument('--out', default=os.path.join(os.path.dirname(__file__), '..', 'art', 'end'))
ap.add_argument('--count', type=int, default=0, help='앞에서부터 이 개수만 저장(남는 빈 칸 버리기)')
a = ap.parse_args()
im = Image.open(a.sheet).convert('RGB'); W, H = im.size; cw, ch = W / a.cols, H / a.rows
os.makedirs(a.out, exist_ok=True); n = 0
print(f'시트 {W}x{H} → 칸 {int(cw)}x{int(ch)} ({a.cols}x{a.rows})')
if cw < 960: print(f'⚠ 칸 가로 {int(cw)}px: 960px 미만이라 큰 화면에서 흐릿할 수 있어요. 더 큰 시트나 칸 수 줄이기를 권해요.')
for r in range(a.rows):
    for c in range(a.cols):
        i = r * a.cols + c
        if a.count and i >= a.count: break
        tx, ty = cw * a.trim, ch * a.trim
        box = (round(c * cw + tx), round(r * ch + ty), round((c + 1) * cw - tx), round((r + 1) * ch - ty))
        p = im.crop(box)
        if p.width > 1280: p = p.resize((1280, round(p.height * 1280 / p.width)), Image.LANCZOS)
        f = os.path.join(a.out, f'{a.prefix}_{a.start + i}.webp'); p.save(f, 'WEBP', quality=82); n += 1
        print('저장', os.path.relpath(f), p.size, os.path.getsize(f) // 1024, 'KB')
print(n, '장 저장 완료')
