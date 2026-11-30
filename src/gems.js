/* disegno delle gemme esagonali */
function gem(el,R){const c=document.createElement('canvas'),s=R*2+16;c.width=c.height=s;const g=c.getContext('2d'),e=EL[el],cx=s/2,cy=s/2;
 const hex=(r,rot=0)=>{g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+rot;g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}g.closePath()};
 g.shadowColor=e.c;g.shadowBlur=10;hex(R);const gr=g.createLinearGradient(0,cy-R,0,cy+R);gr.addColorStop(0,e.l);gr.addColorStop(.45,e.c);gr.addColorStop(1,e.d);g.fillStyle=gr;g.fill();g.shadowBlur=0;
 g.lineWidth=2;g.strokeStyle='#ffffffaa';g.stroke();
 for(let i=0;i<6;i++){const a1=Math.PI/3*i,a2=a1+Math.PI/3;g.beginPath();g.moveTo(cx+R*Math.cos(a1),cy+R*Math.sin(a1));g.lineTo(cx+R*Math.cos(a2),cy+R*Math.sin(a2));g.lineTo(cx+R*.55*Math.cos(a2),cy+R*.55*Math.sin(a2));g.lineTo(cx+R*.55*Math.cos(a1),cy+R*.55*Math.sin(a1));g.closePath();g.fillStyle=`rgba(255,255,255,${[.28,.05,0,.12,.35,.45][i]})`;g.fill();g.fillStyle=`rgba(0,0,0,${[0,.12,.25,.1,0,0][i]})`;g.fill()}
 hex(R*.55);const ig=g.createRadialGradient(cx-R*.15,cy-R*.2,1,cx,cy,R*.6);ig.addColorStop(0,'#fff');ig.addColorStop(.35,e.l);ig.addColorStop(1,e.c);g.fillStyle=ig;g.fill();
 g.fillStyle='#ffffffdd';g.beginPath();g.ellipse(cx-R*.22,cy-R*.28,R*.16,R*.07,-.5,0,7);g.fill();return c}
