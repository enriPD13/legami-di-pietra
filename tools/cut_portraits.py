"""Scontorna i personaggi dei dialoghi disegnati su fondo bianco (gufo, incappucciato, Gnocco) -> docs/img/pt_<nome>.png"""
import os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_heroes import cut
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for k in ['lumen','collezionista','gnocco']:
    r=cut(Image.open(os.path.join(ROOT,'art-raw','portraits',k+'.png')))
    s=300/max(r.size);r=r.resize((round(r.width*s),round(r.height*s)),Image.LANCZOS)
    r.save(os.path.join(ROOT,'docs','img',f'pt_{k}.png'),optimize=True);print(k,r.size)
