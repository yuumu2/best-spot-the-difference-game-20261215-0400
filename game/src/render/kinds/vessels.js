export const vessels={
  boat({shape,line,hatch,c,k,i,block},v) {
    if(v) {
      block(-10,-11,19,12,c)
      block(-12,-13,22,3)
      block(-7,-8,5,5,k,0)
      block(1,-8,5,5,k,0)
    }
    shape(v?'M-21 -3L20 -4L15 10Q4 15 -15 11Z':'M-21 -7Q0 1 21 -7L12 10Q-5 16 -15 9Z')
    line('M-18 -2Q0 4 18 -2',c,1.1)
    hatch(-13,9,8,4,3)
    line('M-17 14Q-9 18 0 14T19 14',i,1)
  },
  mast({shape,line,c},v) {
    shape(v?'M-1 -21L2 -21L2 21H-2Z':'M0 -22L1.5 22H-1.5Z')
    line('M-9 -10H10M-6 -8L0 -4L6 -8')
    line('M0 -8V17',c,.55)
  },
  sail({shape,line,hatch,c},v) {
    shape(v?'M-17 -19H17Q12 -1 18 15L-17 19Q-12 0 -17 -19Z':'M-17 -21Q-4 2 20 14L-18 20Z')
    line('M-14 -9L-14 15L10 12',c,1.2)
    hatch(-11,12,5,5,3)
  },
  flag({shape,line,hatch,c},v) {
    shape(v?'M-19 -14L21 0L-19 14Z':'M-20 -14C-6 -21 5 -6 20 -13L12 0L20 12C5 18 -3 4 -20 13Z')
    line('M-16 -11V9',c,2)
    hatch(-9,5,6,8)
  },
  rope({line,oval,k,c,i},v) {
    const d=v?'M-19 19Q5 12 19 -19':'M-21 -21Q-10 9 21 21'
    line(d,k,4)
    line(d,i,2.5)
    line(d,c,.8)
    oval(-21,v?19:-21,2,2,c,1)
  },
  oar({shape,line,hatch,c},v) {
    shape(v?'M-18 -19L9 6L20 11L12 20L6 10L-20 -16Z':'M-21 14L-11 4L-6 4L17 -19L20 -16L-3 7L-4 12L-15 21Z')
    line(v?'M-15 -15L12 13':'M-14 14L15 -15',c,1.1)
    if(!v) hatch(-14,16,3,5,2)
  },
  net({shape,line,c,k,i},v) {
    shape(v?'M-17 -15H17L13 17H-13Z':'M-21 -13Q0 -20 21 -13L16 15Q0 22 -16 15Z',c)
    for(let a=-14;a<=14;a+=5) {
      line('M'+a+' -12l5 26M'+(a+3)+' -12l-5 26',i,.8)
    }
    line('M-19 -12Q0 -7 19 -12',k,1.6)
  },
  letter({block,line,c,i},v) {
    block(-18,-21,36,42,c,1)
    line('M-9 15V-15H1C16 -15 16 1 2 1H-9'+(v?'':'M0 1L11 15'),i,5)
  }
}
