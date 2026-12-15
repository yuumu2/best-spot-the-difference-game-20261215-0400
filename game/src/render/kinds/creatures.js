export const creatures={
  fish({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-9,0,-22,-15,-21,14)
    E(A,3,0,18,v?14:10)
    E(C,13,-2,3)
    E(K,14,-2,1)
    L(C,1,7,-7,4,0,8,7)
    hatch(C,-6,-4,10,9,3)
  },
  gull({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-23,-12,-10,-10,1,0,12,v?-17:-10,23,-8,9,-3,1,10,-11,-3)
    L(C,1,-16,-8,0,5,10,-5)
  },
  bird({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-5,4,-23,v?-13:-4,-18,12)
    E(A,0,6,15,11)
    E(A,10,-7,9)
    P(O,18,-9,23,-5,17,-4)
    E(C,12,-9,2)
    L(C,2,-14,3,-3,10,5,5)
    L(K,2,-4,16,-5,21,0,21)
  },
  feather({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-17,18,-15,-2,1,-19,19,-21,v?10:16,-5,1,10)
    L(K,2,-21,22,14,-16)
    for(let i=-9;i<=9;i+=5)L(C,1,i,-i,i+9,-i-2)
  },
  child({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-16,21,-10,-6,10,-6,v?22:16,21)
    E(C,0,-11,10)
    E(K,-3,-12,1)
    E(K,4,-12,1)
    L(B,3,-7,-3,7,16)
  },
  leaf({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-15,17,-19,-3,-6,-17,18,-22,v?9:17,-1,3,15)
    L(C,2,-15,16,13,-16)
    for(let i=-9;i<=9;i+=6)L(C,1,i,-i,i-8,-i-2)
  },
  flower({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    for(let j=0;j<8;j++){
      const x=Math.cos(j*.785),y=Math.sin(j*.785)
      if(v)P(A,x*22,y*22,-6*y,6*x,6*y,-6*x)
      else E(A,x*13,y*13,8)
    }
    E(O,0,0,7)
    E(K,0,0,3)
  },
  plant({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    for(let i=-2;i<=2;i++){
      const x=i*9,y=-20+Math.abs(i)*5
      P(A,0,16,x-5,y+6,x,y,x+5,y+8)
      L(C,1,0,12,x,y+4)
    }
    R(v?B:A,-11,11,22,v?11:7)
  }
}
