export const structures={
  house({shape,block,line,hatch,c,k,i},v) {
    block(-17,-6,34,27,c)
    shape(v?'M-21 -6L-14 -17L12 -20L21 -5Z':'M-21 -5L-2 -21L21 -5Z')
    hatch(-13,-7,9,4,3)
    block(-16,-5,32,3,k,0)
    for(const x of [-13,-3,7]) {
      block(x,1,6,9,i,.9)
      line('M'+(x+3)+' 2v7m-2 -4h4',c,.8)
    }
    block(-4,13,9,8,k,.7)
    line('M-14 16H-7M7 14H13M10 17H15',i,.8)
  },
  window({shape,block,line,hatch,c,k},v) {
    if(v) shape('M-16 19V-4A16 16 0 0 1 16 -4V19Z')
    else block(-17,-18,34,37)
    line('M0 -16V17M-15 -2H15M-15 8H15',c,2)
    hatch(-12,-5,3,6)
    block(-20,17,40,4,c)
  },
  cowl({block,shape,line,c,k,hatch},v) {
    block(-10,-2,20,22)
    block(-13,-8,26,9,c)
    line('M-7 -7V-2M0 -7V-2M7 -7V-2',k,3)
    if(v) block(-17,-19,34,12)
    else shape('M-18 -7Q-16 -20 0 -20Q15 -20 18 -7Z')
    hatch(-7,16,4,11)
  },
  shutter({block,line,c,k},v) {
    block(-19,-20,38,40)
    for(let a=-14;a<16;a+=6) line(v?'M'+a+' -16v32':'M-15 '+a+'h30',c,2.6)
    line(v?'M-18 0H18':'M0 -18V18',k,2)
  },
  stall({block,shape,line,c,k,hatch},v) {
    block(-17,-8,2,27,k,.5)
    block(15,-8,2,27,k,.5)
    shape(v?'M-21 -7L-14 -17H15L21 -7Z':'M-21 -7L-9 -20H11L21 -7Z')
    for(let x=-20;x<20;x+=5) shape('M'+x+' -7h5v4q-2 4 -5 0Z',x%10?undefined:c,.8)
    block(-19,9,38,11)
    hatch(-16,18,11,6)
  },
  crate({block,line,hatch,c,k},v) {
    block(-20,-12,40,26)
    for(let y=-8;y<=10;y+=6) line('M-17 '+y+'h34',c,1)
    line(v?'M-18 12L18 -10':'M-18 -10L18 12',k,2)
    hatch(-17,12,10,3)
  },
  desk({block,line,hatch,k,c},v) {
    for(const x of [-17,13]) block(x,1,v?5:3,18,k,.6)
    block(-21,-4,42,6)
    block(-15,2,30,6)
    line('M-12 4H12',c,.9)
    hatch(-18,0,11,3)
  },
  cabinet({block,line,oval,c,k},v) {
    block(-19,-21,38,42)
    for(let y=-19;y<19;y+=v?8:10) for(const x of [-17,1]) {
      block(x,y,16,v?6:8,c,.8)
      block(x+3,y+1,10,3,k,0)
      oval(x+8,y+2.5,1,1,c,0)
    }
  }
}
