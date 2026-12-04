from PIL import Image
import os, glob

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'images')
quality = 82

for jpg in glob.glob(os.path.join(root, '*.jpg')):
    webp = jpg[:-4] + '.webp'
    im = Image.open(jpg).convert('RGB')
    im.save(webp, 'WEBP', quality=quality, method=6)
    jsz = os.path.getsize(jpg); wsz = os.path.getsize(webp)
    print(f"{os.path.basename(jpg)}: {jsz/1024:.0f}KB -> {os.path.basename(webp)}: {wsz/1024:.0f}KB ({(1-wsz/jsz)*100:.0f}% smaller)")
