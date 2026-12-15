export const motifs={
  gear({ctx,block,oval,hatch,c,k},v) {
    const n=v?12:8
    oval(0,0,16,16)
    ctx.save()
    for(let j=0;j<n;j++) {
      block(-3,-21,6,7)
      ctx.rotate(2*Math.PI/n)
    }
    ctx.restore()
    oval(0,0,10,10,c)
    oval(0,0,5,5,k)
    hatch(-9,12,5,3)
  },
  clock({block,oval,line,hatch,c,k,i},v) {
    if(v) block(-19,-19,38,38)
    else oval(0,0,21,21)
    oval(0,0,16,16,c,1.2)
    for(let a=0;a<12;a++) oval(13*Math.cos(a*Math.PI/6),13*Math.sin(a*Math.PI/6),.85,.85,i,0)
    line('M-8 -6L0 0L4 -11',k,2.3)
    oval(0,0,2,2)
    hatch(-7,10,4,3,3,i)
  },
  lace({ctx,oval,line,c,k,i},v) {
    const n=v?8:6
    ctx.save()
    for(let j=0;j<n;j++) {
      oval(0,-12,v?5:6,9,i,1.2)
      oval(0,-13,2,5,c,.7)
      ctx.rotate(2*Math.PI/n)
    }
    ctx.restore()
    oval(0,0,6,6,c)
    oval(0,0,3,3,i,0)
  },
  key({oval,shape,line,c,k},v) {
    shape(v?'M-10 -3H20V8H15V3H-10Z':'M-10 -3H20V10H15V4H11V9H6V3H-10Z')
    oval(-11,0,10,11)
    oval(-11,0,5,5,c)
    line('M0 -1H16',c,1.2)
  },
  roller({block,line,hatch,c,k},v) {
    line(v?'M-16 -5V8H4L10 20':'M17 -6V8H-4L-11 20',k,3)
    block(-18,-16,35,18)
    block(-19,-15,4,16,c,1)
    hatch(-12,-1,9,11)
  },
  tram({shape,block,line,oval,hatch,c,k,i},v) {
    for(const x of [-12,12]) oval(x,14,4,4,k,.5)
    shape(v?'M-20 14V-11L-15 -16H15L20 -11V14Z':'M-20 14V-10Q0 -22 20 -10V14Z')
    block(-19,-11,38,2,k,.7)
    for(let x=-17;x<16;x+=9) {
      block(x,-8,7,10,c,.9)
      line('M'+(x+1)+' 0l4 -6',i,.8)
    }
    line('M-19 5H19M-19 11H19',c,1)
    hatch(-10,10,7,3)
    oval(-15,8,1.9,1.9,c,.6)
    oval(15,8,1.9,1.9,c,.6)
  }
}
