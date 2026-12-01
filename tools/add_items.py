"""Illustrazioni oggetti: elenco "id file" -> art-raw/items/item_<id>.png e docs/img/item_<id>.jpg (240x360),
poi aggiorna ITEM_ART in src/game.js con tutti gli id che hanno un'immagine."""
import os,re,sys
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src_dir,lst=sys.argv[1],sys.argv[2]
for line in open(lst):
    if not line.strip():continue
    i,f=line.split()
    im=Image.open(os.path.join(src_dir,f)).convert('RGB')
    w,h=im.size;tw=round(h*2/3)
    if w>tw:im=im.crop(((w-tw)//2,0,(w-tw)//2+tw,h))
    im=im.crop((3,3,im.width-3,im.height-3))  # via i bordi arrotondati del riquadro
    im.save(os.path.join(ROOT,'art-raw','items',f'item_{i}.png'))
    im.resize((240,360),Image.LANCZOS).save(os.path.join(ROOT,'docs','img',f'item_{i}.jpg'),quality=86,optimize=True)
ids=sorted(int(f[5:-4]) for f in os.listdir(os.path.join(ROOT,'docs','img')) if re.match(r'item_\d+\.jpg$',f))
p=os.path.join(ROOT,'src','game.js');s=open(p).read()
s=re.sub(r'const ITEM_ART=new Set\(\[[^\]]*\]\);',f'const ITEM_ART=new Set([{",".join(map(str,ids))}]);',s)
open(p,'w').write(s);print(len(ids),'illustrati')
