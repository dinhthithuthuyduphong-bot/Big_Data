"""Sinh OnTap_BigData/gioi-han-thi.html từ GIOI_HAN_THI.md ở gốc repo.
Chạy: python3 OnTap_BigData/tools/build_gioi_han.py   (cần: pip install markdown)"""
import os, re, html
import markdown

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
REPO = os.path.dirname(SITE)
src = open(os.path.join(REPO, 'GIOI_HAN_THI.md'), encoding='utf-8').read()

# bảo vệ công thức $...$ khỏi markdown
maths = []
def keep(m):
    maths.append(m.group(0)); return 'MATHPH%dX' % (len(maths) - 1)
src = re.sub(r'\$[^$\n]+\$', keep, src)
body = markdown.markdown(src, extensions=['tables'])
for i, m in enumerate(maths):
    body = body.replace('MATHPH%dX' % i, html.escape(m, quote=False))
body = body.replace('<table>', '<div class="table-wrap"><table>').replace('</table>', '</table></div>')

page = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Giới hạn thi</title>
<link rel="stylesheet" href="assets/katex/katex.min.css">
<script defer src="assets/katex/katex.min.js"></script>
<script defer src="assets/katex/auto-render.min.js"></script>
<link rel="stylesheet" href="assets/style.css">
<script defer src="assets/app.js"></script>
</head>
<body>
<header class="topbar">
  <a class="brand" href="index.html">📊 Ôn tập <span>Big Data</span></a>
  <span class="spacer"></span>
  <a class="btn small" href="de-thi/de-1.html">📝 Đề thi thử</a>
  <button class="btn small" id="themeBtn" type="button">🌙 Tối</button>
</header>
<div class="layout">
<aside class="sidebar"><div class="side-title">Mục lục</div><nav data-auto-toc></nav></aside>
<main class="lt md">
<section class="card">
%s
<p class="muted">Trang này được sinh tự động từ <code>GIOI_HAN_THI.md</code> ở gốc repo. PDF ôn tập: <a href="../On_tap_Big_data_English_2026.pdf">On_tap_Big_data_English_2026.pdf</a>.</p>
</section>
</main>
</div>
</body>
</html>
''' % body
open(os.path.join(SITE, 'gioi-han-thi.html'), 'w', encoding='utf-8').write(page)
print('ok', len(page))
