"""Mosse Supreme: art-raw/supreme/<id>.png -> docs/img/sup_<id>.jpg (400x600) e aggiorna SUP_ART in src/supreme.js"""
import os,re
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw=os.path.join(ROOT,'art-raw','supreme');ids=[]
for f in sorted(os.listdir(raw)):
    k=f[:-4];im=Image.open(os.path.join(raw,f)).convert('RGB');im=im.crop((3,3,im.width-3,im.height-3)).resize((400,600),Image.LANCZOS)
    im.save(os.path.join(ROOT,'docs','img',f'sup_{k}.jpg'),quality=86,optimize=True);ids.append(k)
p=os.path.join(ROOT,'src','supreme.js');s=open(p).read()
s=re.sub(r"const SUP_ART=new Set\(\[[^\]]*\]\);","const SUP_ART=new Set(["+",".join(f"'{i}'" for i in ids)+"]);",s);open(p,'w').write(s);print(ids)
