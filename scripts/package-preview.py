#!/usr/bin/env python3
"""Build a local, double-clickable preview with source. Requires Node/npm and Python 3."""
import pathlib, re, shutil, subprocess, sys, tempfile, zipfile

repo = pathlib.Path(__file__).resolve().parents[1]
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/quietloudlab-local-preview').resolve()
if out == repo or repo in out.parents:
    raise SystemExit('Choose an output directory outside the repository.')
out.mkdir(parents=True, exist_ok=True)
subprocess.run(['npm', 'run', 'build'], cwd=repo, check=True)
with tempfile.TemporaryDirectory(prefix='qll-preview-css-') as temp:
    temp = pathlib.Path(temp)
    html = (repo / 'index.html').read_text()
    config = re.search(r'tailwind.config\s*=\s*(\{.*?\})\s*</script>', html, re.S).group(1)
    import json
    content = [str(repo / 'index.html'), str(repo / 'src/**/*.{ts,tsx}')]
    (temp / 'tailwind.config.cjs').write_text('module.exports = ' + config + ';\nmodule.exports.content = ' + json.dumps(content) + ';')
    (temp / 'input.css').write_text('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n')
    subprocess.run(['npm', 'exec', '--yes', '--package=tailwindcss@3.4.17', '--', 'tailwindcss', '-c', str(temp / 'tailwind.config.cjs'), '-i', str(temp / 'input.css'), '-o', str(temp / 'tailwind.css'), '--minify'], cwd=repo, check=True)
    css = (temp / 'tailwind.css').read_text()

assets = repo / 'dist/assets'
js_file = next(assets.glob('*.js'))
css += '\n' + '\n'.join(p.read_text() for p in assets.glob('*.css'))
js = js_file.read_text().replace('/images/', 'public/images/')
# Vite emits one self-contained script here; classic scripts also work over file://.
if re.search(r'(?<![\w.])(import|export)\s', js) or 'import.meta' in js:
    raise SystemExit('The bundle now contains module syntax; update the portable packager.')
(out / 'site.js').write_text(js)
(out / 'site.css').write_text(css)
html = (repo / 'dist/index.html').read_text().replace('<html lang="en">', '<html lang="en" data-portable-preview>')
html = re.sub(r'<script[^>]*src="https://cdn.usefathom.com/[^>]*></script>', '', html)
html = re.sub(r'<script src="https://cdn.tailwindcss.com"></script>\s*<script>.*?</script>', '', html, flags=re.S)
html = re.sub(r'<script type="module" crossorigin src="[^"]+"></script>', '<script defer src="./site.js"></script>', html)
html = re.sub(r'<link rel="stylesheet" crossorigin href="[^"]+">', '<link rel="stylesheet" href="./site.css">', html)
(out / 'Homepage.html').write_text(html)
work_html = html.replace('<script defer src="./site.js"></script>', '<script>if (!location.hash) history.replaceState(null, "", "#/work");</script><script defer src="./site.js"></script>')
(out / 'Work.html').write_text(work_html)
(out / 'New-section.html').write_text('<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=Homepage.html#/#working-together"><title>quietloudlab</title><a href="Homepage.html#/#working-together">Open the homepage</a></html>')
for folder in ['src', 'tests', 'docs', 'scripts']:
    shutil.copytree(repo / folder, out / folder, dirs_exist_ok=True)
shutil.copytree(repo / 'public', out / 'public', dirs_exist_ok=True, ignore=shutil.ignore_patterns('*qa*'))
for name in ['index.html', 'package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts']:
    shutil.copy2(repo / name, out / name)
# An existing output directory is permitted, but no old compiled assets are copied.
readme = '''# quietloudlab — homepage + work

Unzip the whole folder, then open **Work.html** in a browser. Open **Homepage.html** to start at the homepage. Keep site.js, site.css and public/ beside the HTML files. No server or installation is required for this preview.

## Try it

1. Filter the work by a need: shape a product, improve an experience, find a direction, or build team capability.
2. Open a project and explore “The question”, “The work” and “What changed”. The tabs also support the arrow keys.
3. Choose “Bring your question” to open an inquiry carrying the project context.
4. Return to the filtered work, open a related case, or visit an original case/live tool.

Seven featured projects: Atlas & Studio, Sugar Creek, Lore, Collaboration Canvas, PostNL, Pathology, and Designing with Futures. The wider-practice list links to teaching and earlier Fujitsu work.

The existing homepage, brand and inquiry flow are retained. Work navigation now opens the new page. Prior IBM work is explicitly credited, and schematics are labelled as redrawn.

This is a local review version. Nothing has been pushed or published. Confirm Lore and PostNL’s public framing before release; see docs/work-content.md for evidence, credits and content limits.

Fonts, external tools, booking and form delivery require internet. The preview has no analytics script. Forms still use the existing live submission endpoints; checking the page does not submit anything automatically.

## Source

The source is included. Run npm ci, then npm run dev. Run npm run build for the hosted build; node --test tests/*.test.mjs for checks. The portable preview uses hash routes; normal hosted URLs keep /work and /speaking paths.

Repository: https://github.com/quietloudlab/quietloudlab.github.io
Local branch: preview/homepage-guided-paths

Regenerate a portable package with: python3 scripts/package-preview.py /absolute/output/folder
'''
(out / 'README.md').write_text(readme)
archive = out.with_suffix('.zip')
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for p in sorted(out.rglob('*')):
        if p.is_file(): z.write(p, pathlib.Path(out.name) / p.relative_to(out))
print(str(archive))
print(f'{archive.stat().st_size:,} bytes')
