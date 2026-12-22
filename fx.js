(()=>{
const name=document.body.dataset.filter, q=new URLSearchParams(location.search);
const k=Math.max(0,Math.min(2,parseFloat(q.get('strength')??1)||0));
const c=document.createElement('canvas'), x=c.getContext('2d');
document.body.appendChild(c);
if(q.has('preview')) document.body.style.background='linear-gradient(#5d7fa3 0 45%,#c9a27e 45% 60%,#3f4a35 60%,#14140f)';
let W,H;
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};
addEventListener('resize',size);size();

const a=v=>Math.min(1,v*k);
const rgb=(col,o)=>`rgba(${col},${a(o)})`;
const fill=(style,y=0,h=H)=>{x.fillStyle=style;x.fillRect(0,y,W,h)};
const linear=(stops,x1=0,y1=0,x2=0,y2=H)=>{const g=x.createLinearGradient(x1,y1,x2,y2);stops.forEach(([p,s])=>g.addColorStop(p,s));return g};
const radial=(cx,cy,r0,r1,col,o0,o1)=>{const g=x.createRadialGradient(cx,cy,r0,cx,cy,r1);g.addColorStop(0,rgb(col,o0));g.addColorStop(1,rgb(col,o1));fill(g)};
const vignette=(o,col='0,0,0')=>radial(W/2,H/2,Math.min(W,H)*.35,Math.hypot(W,H)/2,col,0,o);

const P=Array.from({length:220},()=>({x:Math.random(),y:Math.random(),z:Math.random()*.8+.2}));
const n=document.createElement('canvas');n.width=n.height=160;
{const nx=n.getContext('2d'),d=nx.createImageData(160,160);
for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=255}
nx.putImageData(d,0,0)}
const grain=o=>{x.save();x.globalAlpha=a(o);x.translate(-Math.random()*160,-Math.random()*160);x.fillStyle=x.createPattern(n,'repeat');x.fillRect(0,0,W+160,H+160);x.restore()};

const F={
mono(){fill(rgb('128,128,128',.5));vignette(.6);grain(.07)},
bright(){fill(rgb('255,255,255',.16));radial(W/2,H/2,0,Math.hypot(W,H)/2,'255,250,235',.06,.16)},
cinematic(){
  fill(linear([[0,rgb('0,120,150',.22)],[.5,rgb('255,140,40',.08)],[1,rgb('0,60,90',.26)]]));
  vignette(.65);const b=H*(W>H?.11:.08);x.fillStyle='#000';x.fillRect(0,0,W,b);x.fillRect(0,H-b,W,b)},
snowfall(t){
  fill(rgb('150,190,235',.18));vignette(.45,'225,240,255');
  x.fillStyle=rgb('255,255,255',.9);
  for(const p of P){const y=(p.y+t*.06*p.z)%1*H, px=p.x*W+Math.sin(t*p.z+p.y*20)*25;
    x.beginPath();x.arc(px,y,p.z*4,0,7);x.fill()}},
cyberpunk(t){
  fill(linear([[0,rgb('255,0,170',.28)],[.5,rgb('80,0,160',.1)],[1,rgb('0,230,255',.28)]],0,0,W,H));
  vignette(.55,'15,0,40');x.fillStyle=rgb('0,0,0',.14);for(let y=0;y<H;y+=4)x.fillRect(0,y,W,1);
  fill(rgb('0,255,255',.12),(t*.2%1)*H,3)},
golden(){fill(rgb('255,150,30',.14));radial(W*.85,H*.1,0,Math.max(W,H),'255,190,80',.45,0);vignette(.3,'70,25,0')},
vintage(){
  fill(rgb('150,105,50',.24));vignette(.6,'40,20,0');grain(.09);
  if(Math.random()<.3){x.fillStyle=rgb('255,240,210',.3);x.fillRect(Math.random()*W,0,1,H)}},
rain(t){
  fill(rgb('30,55,80',.28));vignette(.5,'5,15,30');
  x.strokeStyle=rgb('200,220,255',.45);x.lineWidth=1.3;
  for(const p of P){const y=(p.y+t*(.9+p.z))%1*H, px=p.x*W;
    x.beginPath();x.moveTo(px,y);x.lineTo(px-4*p.z,y+30*p.z);x.stroke()}},
dreamy(t){
  fill(rgb('255,180,220',.13));vignette(.4,'255,225,245');
  for(const p of P.slice(0,28)){const y=(1-(p.y+t*.02*p.z)%1)*H,px=p.x*W+Math.sin(t*.5+p.x*9)*20,r=10+p.z*28;
    const g=x.createRadialGradient(px,y,0,px,y,r);g.addColorStop(0,rgb('255,235,250',.3));g.addColorStop(1,rgb('255,235,250',0));
    x.fillStyle=g;x.beginPath();x.arc(px,y,r,0,7);x.fill()}},
vhs(t){
  fill(rgb('60,40,120',.1));grain(.1);x.fillStyle=rgb('0,0,0',.18);for(let y=0;y<H;y+=3)x.fillRect(0,y,W,1);
  fill(rgb('255,255,255',.1),(t*.13%1)*H,H*.04);
  const s=Math.floor(t),z=v=>String(v).padStart(2,'0');
  x.fillStyle='#fff';x.font=`bold ${Math.max(16,W*.03)}px monospace`;x.fillText('PLAY ▶',W*.05,H*.08);
  x.fillText(`${z(s/3600|0)}:${z(s/60%60|0)}:${z(s%60)}`,W*.05,H*.94)},
night(){fill(rgb('5,20,60',.42));radial(W*.8,H*.12,0,Math.min(W,H)*.6,'170,200,255',.3,0);vignette(.7,'0,3,15')}
};

let last=0;
function loop(ms){requestAnimationFrame(loop);if(ms-last<32)return;last=ms;x.clearRect(0,0,W,H);F[name]?.(ms/1000)}
requestAnimationFrame(loop);
})();
