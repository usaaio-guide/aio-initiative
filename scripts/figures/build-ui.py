"""Compile original TikZ diagrams and package locally installed Latin Modern.

Requires pdflatex, PyMuPDF, and fontTools. Outputs are committed for static hosting.
"""
from pathlib import Path
import subprocess, tempfile, shutil
import fitz
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[2]
out = root / 'public/assets/diagrams'
out.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    result = subprocess.run(['/Library/TeX/texbin/pdflatex','-interaction=nonstopmode','-halt-on-error','-output-directory',tmp,str(Path(__file__).with_name('ui-diagrams.tex'))],stdout=subprocess.PIPE,text=True)
    if result.returncode:
        raise RuntimeError(result.stdout[-3500:])
    doc = fitz.open(Path(tmp)/'ui-diagrams.pdf')
    for page,name in zip(doc,['descent','linear-algebra','calculus','probability','classification','graphs','attention']):
        rects = [d['rect'] for d in page.get_drawings()] + [fitz.Rect(b[:4]) for b in page.get_text('blocks')]
        box = fitz.Rect(rects[0])
        for rect in rects[1:]: box |= rect
        box += (-8,-8,8,8)
        page.set_cropbox(box & page.rect)
        (out/(name+'.svg')).write_text(page.get_svg_image(text_as_path=True))
fonts = root / 'public/assets/fonts'
fonts.mkdir(exist_ok=True)
source = Path('/usr/local/texlive/2026basic/texmf-dist/fonts/opentype/public/lm')
for style in ['regular','bold','italic']:
    font = TTFont(source/f'lmroman10-{style}.otf')
    font.flavor = 'woff2'
    font.save(fonts/f'lmroman10-{style}.woff2')
    if style=='regular':
        notices = [n.toUnicode() for n in font['name'].names if n.nameID in [0,13,14]]
        (fonts/'LICENSE-latin-modern.txt').write_text('\n\n'.join(dict.fromkeys(notices)))
print('Built seven TikZ SVGs and three Latin Modern webfonts.')
