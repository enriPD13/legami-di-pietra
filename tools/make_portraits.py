"""Ritratti per i dialoghi (volto e busto) ritagliati dalle carte: docs/img/pt_<id>.jpg 240x300.
P: id -> (file carta, centro x, alto, larghezza) in frazioni della carta."""
import os
from PIL import Image,ImageFilter
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));IMG=os.path.join(ROOT,'docs','img')
P={'brace':('warrior',.47,.07,.38),'aurea':('rogue',.6,.06,.55),'silvana':('archer',.53,.05,.55),'nerea':('mage',.53,.03,.5),
'bramante':('bramante',.5,.07,.58),'cesare':('cesare',.55,.03,.58),'cleopatra':('cleopatra',.4,.02,.55),'elena':('elena',.47,.1,.55),
'tomoe':('tomoe',.43,.06,.55),'kaori':('kaori',.4,.04,.55),'rancore':('rancore',.45,.04,.55),'vipra':('vipra',.38,.1,.55),'ix9':('ix9',.42,.01,.55)}
for k,(f,cx,top,w) in P.items():
    im=Image.open(os.path.join(IMG,f'hero_{f}Card.jpg')).convert('RGB');W,H=im.size
    cw=w*W;ch=cw*1.25;x0=max(0,min(W-cw,cx*W-cw/2));y0=max(0,min(H-ch,top*H))
    c=im.crop((round(x0),round(y0),round(x0+cw),round(y0+ch))).resize((240,300),Image.LANCZOS)
    if W<300:c=c.filter(ImageFilter.UnsharpMask(1.2,60,2))
    c.save(os.path.join(IMG,f'pt_{k}.jpg'),quality=88)
print('ok')
