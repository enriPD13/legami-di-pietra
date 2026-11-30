/* icone dei blocchi abilità (normali e super) */
const R=40,GEM={};ELS.forEach(e=>GEM[e]=gem(e,R-3));
/* blocchi speciali: icone disegnate in codice */
const SK={sword:{n:'Spada',el:'fire'},bomb:{n:'Bomba',el:'light'},arrow:{n:'Freccia',el:'earth'},potion:{n:'Pozione',el:'water'}};
const SKS=Object.keys(SK);
function hexPath(g,cx,cy,r){g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i;g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}g.closePath()}
function skillIcon(k,sup,r){const c=document.createElement('canvas'),s=r*2+20;c.width=c.height=s;const g=c.getContext('2d'),m=s/2,e=EL[SK[k].el];
 g.shadowColor=sup?'#ffe27a':e.c;g.shadowBlur=sup?16:8;hexPath(g,m,m,r);const gr=g.createLinearGradient(0,m-r,0,m+r);gr.addColorStop(0,'#5a4a7a');gr.addColorStop(1,'#1c1230');g.fillStyle=gr;g.fill();g.shadowBlur=0;
 g.lineWidth=sup?4:3;const rim=g.createLinearGradient(0,m-r,0,m+r);rim.addColorStop(0,'#fff3c4');rim.addColorStop(.5,sup?'#ffcf3a':'#d9a441');rim.addColorStop(1,'#7a5210');g.strokeStyle=rim;g.stroke();
 hexPath(g,m,m,r*.72);g.fillStyle=e.c+'55';g.fill();
 g.save();g.translate(m,m);const u=r/30;g.scale(u,u);g.lineCap=g.lineJoin='round';g.strokeStyle='#1a1030';g.lineWidth=3;
 if(k==='sword'&&!sup){g.rotate(-Math.PI/4);g.fillStyle='#e9f1ff';g.beginPath();g.moveTo(0,-20);g.lineTo(4,-14);g.lineTo(4,8);g.lineTo(-4,8);g.lineTo(-4,-14);g.closePath();g.fill();g.stroke();g.fillStyle='#ffcf3a';g.fillRect(-11,8,22,4);g.strokeRect(-11,8,22,4);g.fillStyle='#8a3a12';g.fillRect(-2.5,12,5,9);g.strokeRect(-2.5,12,5,9)}
 if(k==='bomb'&&!sup){g.fillStyle='#2b2b3a';g.beginPath();g.arc(-2,4,13,0,7);g.fill();g.stroke();g.strokeStyle='#c99a5a';g.beginPath();g.moveTo(6,-7);g.quadraticCurveTo(12,-16,16,-14);g.stroke();g.fillStyle='#ffd34d';g.beginPath();g.arc(17,-15,4,0,7);g.fill();g.fillStyle='#ffffff99';g.beginPath();g.arc(-7,-1,4,0,7);g.fill()}
 if(k==='arrow'&&!sup){g.rotate(-Math.PI/4);g.strokeStyle='#8a5a2a';g.lineWidth=4;g.beginPath();g.moveTo(0,18);g.lineTo(0,-10);g.stroke();g.fillStyle='#d4ffd0';g.strokeStyle='#1a1030';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-21);g.lineTo(7,-9);g.lineTo(-7,-9);g.closePath();g.fill();g.stroke();g.fillStyle='#4fd16a';[[-1,1]].forEach(()=>{g.beginPath();g.moveTo(0,12);g.lineTo(-7,20);g.lineTo(-7,13);g.closePath();g.fill();g.beginPath();g.moveTo(0,12);g.lineTo(7,20);g.lineTo(7,13);g.closePath();g.fill()})}
 /* versioni Super: spada doppia, tre candelotti di dinamite, arco con tre frecce */
 if(k==='sword'&&sup){[-1,1].forEach(sd=>{g.save();g.rotate(sd*Math.PI/4);g.scale(.92,.92);g.fillStyle='#e9f1ff';g.beginPath();g.moveTo(0,-22);g.lineTo(4,-16);g.lineTo(4,6);g.lineTo(-4,6);g.lineTo(-4,-16);g.closePath();g.fill();g.stroke();g.fillStyle='#ffcf3a';g.fillRect(-11,6,22,4);g.strokeRect(-11,6,22,4);g.fillStyle='#8a3a12';g.fillRect(-2.5,10,5,10);g.strokeRect(-2.5,10,5,10);g.restore()})}
 if(k==='bomb'&&sup){[[-11,-.18],[0,0],[11,.18]].forEach(([x,a])=>{g.save();g.translate(x,4);g.rotate(a);g.fillStyle='#d8322a';g.fillRect(-5,-14,10,28);g.strokeRect(-5,-14,10,28);g.fillStyle='#ffffff55';g.fillRect(-3,-12,2.5,24);g.strokeStyle='#c99a5a';g.lineWidth=2;g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(3,-20,1,-23);g.stroke();g.fillStyle='#ffd34d';g.beginPath();g.arc(1,-24,2.6,0,7);g.fill();g.strokeStyle='#1a1030';g.lineWidth=3;g.restore()});g.fillStyle='#8a5a2a';g.fillRect(-17,4,34,5);g.strokeRect(-17,4,34,5)}
 if(k==='arrow'&&sup){g.rotate(-.55);g.translate(2,0);g.strokeStyle='#a0662a';g.lineWidth=5.5;g.beginPath();g.moveTo(-12,-20);g.quadraticCurveTo(14,0,-12,20);g.stroke();g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.beginPath();g.moveTo(-12,-20);g.lineTo(-12,20);g.stroke();
  [-.42,0,.42].forEach(a=>{g.save();g.translate(-12,0);g.rotate(a);g.strokeStyle='#d9b27a';g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.lineTo(26,0);g.stroke();g.fillStyle='#d4ffd0';g.strokeStyle='#1a1030';g.lineWidth=2;g.beginPath();g.moveTo(31,0);g.lineTo(24,-4.5);g.lineTo(24,4.5);g.closePath();g.fill();g.stroke();g.fillStyle='#4fd16a';g.beginPath();g.moveTo(2,0);g.lineTo(-4,-4);g.lineTo(-1,0);g.lineTo(-4,4);g.closePath();g.fill();g.restore()})}
 if(k==='potion'){g.fillStyle='#bfe3ff';g.beginPath();g.moveTo(-5,-16);g.lineTo(5,-16);g.lineTo(5,-6);g.quadraticCurveTo(16,0,13,10);g.quadraticCurveTo(9,20,0,20);g.quadraticCurveTo(-9,20,-13,10);g.quadraticCurveTo(-16,0,-5,-6);g.closePath();g.fill();g.stroke();g.fillStyle='#3aa0ff';g.beginPath();g.moveTo(-11,4);g.quadraticCurveTo(0,0,11,4);g.quadraticCurveTo(10,18,0,18);g.quadraticCurveTo(-10,18,-11,4);g.fill();g.fillStyle='#8a5a2a';g.fillRect(-6,-21,12,6);g.strokeRect(-6,-21,12,6)}
 g.restore();
 if(sup&&k==='potion'){g.font=`900 ${r*.5}px Nunito`;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#5a3a00';g.strokeText('S',m+r*.55,m-r*.38);g.fillStyle='#fff0a8';g.fillText('S',m+r*.55,m-r*.38)}
 return c}
function rainbowIcon(r){const c=document.createElement('canvas'),s=r*2+16;c.width=c.height=s;const g=c.getContext('2d'),m=s/2;g.shadowColor='#fff';g.shadowBlur=10;hexPath(g,m,m,r);
 const cg=g.createConicGradient?g.createConicGradient(0,m,m):null;if(cg){['#ff5a2a','#ffc531','#4fd16a','#3aa0ff','#b06aff','#ff5a2a'].forEach((col,i)=>cg.addColorStop(i/5,col));g.fillStyle=cg}else g.fillStyle='#ccc';g.fill();g.shadowBlur=0;g.lineWidth=2;g.strokeStyle='#fff';g.stroke();
 hexPath(g,m,m,r*.5);const ig=g.createRadialGradient(m-4,m-5,1,m,m,r*.55);ig.addColorStop(0,'#fff');ig.addColorStop(1,'#ffffff22');g.fillStyle=ig;g.fill();return c}
const ICON={};SKS.forEach(k=>{ICON[k]=skillIcon(k,0,R-3);ICON[k+'S']=skillIcon(k,1,R-3)});ICON.rainbow=rainbowIcon(R-3);
const iconOf=g=>g.t==='n'?GEM[g.el]:g.t==='r'?ICON.rainbow:ICON[g.k+(g.sup?'S':'')];

