# Copies public/ to dist/ and stamps a version on the asset links.
import hashlib, os, shutil, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src, dst = os.path.join(root, 'public'), os.path.join(root, 'dist')
h = hashlib.sha1()
for base, _, files in sorted(os.walk(os.path.join(src, 'assets'))):
    for n in sorted(files):
        h.update(open(os.path.join(base, n), 'rb').read())
v = h.hexdigest()[:10]
if os.path.exists(dst): shutil.rmtree(dst)
shutil.copytree(src, dst)
for page in ('index.html', 'admin/index.html'):
    p = os.path.join(dst, page)
    if os.path.exists(p):
        txt = open(p).read().replace('__V__', v)
        open(p, 'w').write(txt)
print('built', v)
