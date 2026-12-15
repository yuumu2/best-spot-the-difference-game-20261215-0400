import { PALETTE as p } from '../config/rates.js'
export function tools(ctx,random,ink) {
  const {cream:c,soot:k}=p, i=p[ink]
  const jitter=()=>random()*.64-.32
  const paint=(path,color,width,edge)=>{
    if(color) {ctx.fillStyle=color;ctx.fill(path)}
    if(width) {ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke(path)}
  }
  const shape=(d,color=i,width=1.65,edge=k)=>paint(new Path2D(d),color,width,edge)
  const line=(d,color=k,width=1.5)=>shape(d,null,width,color)
  function oval(x,y,rx,ry,color=i,width=1.65,edge=k) {
    const path=new Path2D()
    path.ellipse(x,y,rx,ry,0,0,Math.PI*2)
    paint(path,color,width,edge)
  }
  function block(x,y,w,h,color=i,width=1.65) {
    const path=new Path2D()
    path.moveTo(x+jitter(),y)
    path.lineTo(x+w,y+jitter())
    path.lineTo(x+w+jitter(),y+h)
    path.lineTo(x,y+h+jitter())
    path.closePath()
    paint(path,color,width,k)
  }
  function hatch(x,y,n,length=5,step=3,color=c,slant=2) {
    for(let a=0;a<n;a++) {
      const u=x+a*step+jitter(),v=y+jitter()
      shape('M'+u+' '+v+'l'+slant+' '+(-length+jitter())+' l1 .4Z',color,0)
    }
  }
  return {ctx,p,c,k,i,shape,line,oval,block,hatch,jitter}
}
