import {INKS} from '../config/rates.js'
export function carve(ctx,random,ink){
  const {cream:C,soot:K,indigo:I,ochre:O,sage:S}=INKS
  const A=INKS[ink], B=A===I?O:I
  const jitter=()=>random()-.5
  function trace(points,closed){
    ctx.beginPath()
    ctx.moveTo(points[0]+jitter(),points[1]+jitter())
    for(let i=2;i<points.length+(closed?2:0);i+=2){
      const x=points[i-2],y=points[i-1],u=points[i%points.length],v=points[(i+1)%points.length]
      const n=Math.ceil(Math.hypot(u-x,v-y)/6)
      for(let j=1;j<=n;j++)ctx.lineTo(x+(u-x)*j/n+jitter(),y+(v-y)*j/n+jitter())
    }
    if(closed)ctx.closePath()
  }
  function L(color,width,...p){
    trace(p,false)
    ctx.strokeStyle=color
    ctx.lineWidth=width
    ctx.stroke()
  }
  function P(color,...p){
    trace(p,true)
    ctx.fillStyle=color
    ctx.fill()
    ctx.lineWidth=1.25
    ctx.strokeStyle=K
    ctx.stroke()
    if(color===C)return
    ctx.save()
    ctx.clip()
    const xs=p.filter((_,i)=>!(i%2)),ys=p.filter((_,i)=>i%2)
    const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
    for(let i=0;i<w*h/125;i++){
      const u=x+random()*w,v=y+random()*h
      L(C,.45+random()*.6,u,v,u+random()*5,v-1.5)
    }
    ctx.restore()
  }
  const R=(c,x,y,w,h)=>P(c,x,y,x+w,y,x+w,y+h,x,y+h)
  function E(c,x,y,w,h=w){
    const p=[]
    for(let i=0;i<24;i++){
      const t=i*Math.PI/12
      p.push(x+w*Math.cos(t),y+h*Math.sin(t))
    }
    P(c,...p)
  }
  function hatch(c,x,y,w,h,n=6){
    for(let i=0;i<n;i++)L(c,1,x+i*w/n,y,x+i*w/n-3,y+h)
  }
  return {A,B,C,K,I,O,S,P,L,E,R,hatch}
}
