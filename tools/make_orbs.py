"""Icone dei cerchi del menu: art-raw/icons/orb_<k>.png (sfondo verde) -> docs/img/orb_<k>.png scontornate, 260px"""
import os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_variants import bgcut
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for k in ['battle','quest','guild','hell']:
    im=Image.open(os.path.join(ROOT,'art-raw','icons',f'orb_{k}.png'));im=im.crop((4,4,im.width-4,im.height-4))
    r=bgcut(im,60);r.thumbnail((260,260),Image.LANCZOS);r.save(os.path.join(ROOT,'docs','img',f'orb_{k}.png'),optimize=True);print(k,r.size)
