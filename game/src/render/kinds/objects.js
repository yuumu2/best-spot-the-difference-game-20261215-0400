export const objects={
  lantern({shape,block,line,hatch,oval,c,k},v) {
    if(v) block(-14,-16,28,32)
    else oval(0,0,16,18)
    block(-9,-20,18,5,k,1)
    block(-9,15,18,5,k,1)
    line('M-7 -13Q-14 0 -7 13M7 -13Q14 0 7 13M0 -14V14',c,1.4)
    hatch(-6,5,3,8)
  },
  kite({shape,line,c,k,i,hatch},v) {
    shape(v?'M0 -21L16 -10L10 4H-10L-16 -10Z':'M0 -21L16 -11L0 6L-16 -11Z')
    shape('M0 -20V4L-15 -11Z',c,1)
    line('M-15 -11H15M0 5C-1 17 19 5 17 16Q16 23 7 19',k,2.4)
    shape('M4 9L10 6L9 15Z')
    hatch(2,-8,3,5)
  },
  moon({oval,shape,hatch,c},v) {
    if(v) shape('M6 -19A20 20 0 1 0 19 6Q-6 11 6 -19Z')
    else oval(0,0,20,20)
    hatch(-13,10,6,5)
    hatch(-7,15,5,3)
  },
  basket({shape,line,hatch,c,k},v) {
    line('M-15 -2C-13 -23 13 -23 15 -2',k,3)
    shape(v?'M-17 -5H17V17H-17Z':'M-20 -5H20L14 16H-14Z')
    line('M-17 0H17M-15 7H15',c,1.6)
    hatch(-13,13,9,15,3,c,-1)
  },
  hat({shape,line,hatch,c},v) {
    shape(v?'M-21 6L0 -16L21 6L0 11Z':'M-21 6L-13 0Q-12 -14 0 -14Q13 -14 14 0L21 6Q0 14 -21 6Z')
    line('M-13 0Q0 5 13 0',c,2)
    hatch(-9,-2,4,6)
  },
  drum({oval,shape,line,c,k,i},v) {
    oval(0,0,20,20)
    oval(0,0,16,16,c,1)
    shape(v?'M-11 -8L12 0L-11 9Z':'M-12 -11L13 -2L3 1L9 12L-10 5L-2 1Z',i,1.6)
    line('M-16 -9L-13 -13M13 13L16 9',c,1.2)
  },
  plant({line,shape,hatch,c,k},v) {
    line('M0 11Q-8 -6 8 -18M-3 4L-14 -10M-1 6L14 -3',k,2)
    shape(v?'M-4 0L-21 -9L-12 -10L-16 -19L-4 -12Z M0 -6L3 -20L18 -21L11 -10Z M2 6L9 -6L21 -4L13 5Z':'M-4 0Q-22 0 -19 -15Q-3 -16 -4 0Z M1 -5Q0 -21 16 -19Q17 -4 1 -5Z M1 6Q8 -9 20 -4Q20 8 1 6Z')
    shape('M-12 7H12L8 20H-8Z')
    hatch(-7,17,5,7)
    line('M-7 -4L-15 -11M5 -9L12 -16M7 4L15 -2',c,1)
  },
  cup({oval,shape,line,hatch,c,k},v) {
    oval(13,0,8,9,c,3)
    shape(v?'M-15 -14H12L8 15H-12Z':'M-18 -9H12Q12 15 -3 15Q-17 15 -18 -9Z')
    oval(-3,v?-14:-9,14,3,c,1.6)
    hatch(-11,7,4,10)
  },
  pot({shape,oval,line,hatch,c,k},v) {
    oval(13,1,8,10,c,3)
    shape('M-7 8L-21 -9H-16L-4 -3Z')
    if(v) shape('M-8 -16H8L12 17H-12Z')
    else oval(0,3,14,14)
    oval(0,v?-17:-11,9,3)
    hatch(-8,10,5,10)
    line('M-10 13H10',c,1.2)
  },
  lamp({line,shape,oval,hatch,c,k},v) {
    line('M0 -21V-10',k,2)
    oval(0,6,7,10,c)
    shape(v?'M-12 -11H12L13 6H-13Z':'M-6 -11H6L20 6H-20Z')
    hatch(-10,3,7,7)
    line('M-9 12L-14 17M9 12L14 17M0 17V21',k,1.5)
  },
  book({shape,line,block,hatch,c,k},v) {
    if(v) {
      shape('M-21 -13Q-10 -17 0 -10Q10 -17 21 -13V14Q10 10 0 16Q-10 10 -21 14Z')
      line('M0 -10V15',k,2)
    } else {
      block(-19,-14,38,28)
      block(-15,7,34,5,c,1)
      line('M-13 -13V6',c,1.3)
    }
    hatch(-9,3,6,9)
  }
}
