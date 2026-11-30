"""Ritaglia una mappa generata (quadrata) nel formato 720x830 di docs/img/map_<nome>.jpg
e converte i punti del sentiero (pixel dell'immagine sorgente) nelle posizioni % dei livelli.
Uso: python tools/make_map.py sorgente.png roma "[[70,262],[205,355],...]"   (6 punti, dal primo livello al boss)
Le posizioni vanno poi copiate in CH_AT dentro src/game.js."""
import sys,json,os
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src,name=sys.argv[1],sys.argv[2];pts=json.loads(sys.argv[3])
im=Image.open(src).convert('RGB');W,H=im.size;s=830/H;im=im.resize((round(W*s),830),Image.LANCZOS);off=(im.width-720)//2
im.crop((off,0,off+720,830)).save(os.path.join(ROOT,'docs','img',f'map_{name}.jpg'),quality=86)
print(json.dumps([[min(90,max(10,round((x*s-off)/720*100))),min(90,max(9,round(y*s/830*100)))] for x,y in pts]))
