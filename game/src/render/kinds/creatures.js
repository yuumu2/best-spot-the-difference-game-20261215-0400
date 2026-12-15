export const creatures={
  fish({shape,line,oval,c,k,hatch},v) {
    shape(v?'M-20 -11L-9 -5L-4 -15L0 -9L6 -14L9 -7Q17 -5 21 1Q8 16 -8 6L-21 12L-17 0Z':'M-21 -10L-10 -4Q6 -16 21 0Q10 13 -10 5L-21 10L-18 0Z')
    oval(12,-2,2.7,2.7,c,1)
    oval(13,-2,1.2,1.2,k,0)
    line('M7 -6Q1 0 7 6M-15 -3L-11 0L-15 3',c,1.2)
    hatch(-8,4,4,7,2.5)
  },
  gull({shape,line,c},v) {
    shape(v?'M-21 -4Q-9 -13 1 -1Q8 -18 20 -18L11 -4L5 6L-4 10L-2 4Z':'M-21 -14Q-8 -14 1 1Q8 -6 21 -4L11 3L5 4L-1 14L-5 5Z')
    line('M-14 -9L-2 3L1 3',c,1.3)
  },
  pigeon({shape,oval,line,c,k,hatch},v) {
    shape('M-20 7L-9 1Q-1 0 3 -11Q7 -20 15 -13L20 -9L14 -7Q17 10 3 13L-12 10L-20 12Z')
    oval(10,-11,1.6,1.6,c,.7)
    line('M0 13L-2 18H3M6 13V17H10',k)
    shape(v?'M4 3Q-1 -20 -17 -19L-10 3Q-6 8 4 3Z':'M6 1Q-7 -5 -15 8Q0 11 6 1Z',c,1.2)
    hatch(-10,6,4,4,3,k)
  },
  cat({shape,line,oval,c,k,i,hatch},v) {
    line(v?'M-5 13Q-22 16 -17 -7':'M-5 13Q-23 7 -16 -10Q-12 -16 -10 -9',k,5)
    shape(v?'M-14 16Q-13 3 2 -2L3 -16L9 -11L18 -16L18 -2L14 5L15 16Z':'M-10 17Q-15 2 0 -5L0 -19L8 -13L17 -18L18 -4L12 3L14 17Z')
    oval(6,-6,1.9,2,c,0)
    oval(14,-6,1.9,2,c,0)
    line('M8 -2H11M4 6L6 16',c,1.2)
    hatch(-7,13,3,7)
  },
  child({shape,oval,line,block,hatch,c,k},v) {
    line('M-5 11V20H-9M5 12V20H9',k,3)
    oval(0,-10,8,9,c)
    shape(v?'M-9 -8Q-9 -22 1 -20L10 -13L-2 -14Z':'M-9 -6Q-12 -22 3 -19L10 -12L3 -14L-3 -9Z',k)
    oval(4,-9,1,1,k,0)
    shape(v?'M-5 -2H5L15 15H-13Z':'M-6 -2H6L11 15H-10Z')
    line('M-4 1L7 12M5 0L0 5',c,1.3)
    hatch(-7,12,3,5)
  }
}
