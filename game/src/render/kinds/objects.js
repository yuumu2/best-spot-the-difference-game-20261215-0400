export const objects={
  bell({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    E(K,0,16,5)
    E(A,0,-5,14,15)
    P(A,-13,-5,13,-5,v?17:22,14,-21,14)
    L(C,2,-13,9,14,9)
  },
  lamp({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    R(K,-7,-22,14,8)
    if(v)R(A,-16,-15,32,31)
    else E(A,0,1,16,18)
    E(C,-4,-4,5,8)
    L(K,3,-10,18,10,18)
  },
  box({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    R(A,-21,-14,42,31)
    if(v)R(K,-23,-20,46,9)
    R(C,-10,-6,20,10)
    L(K,2,-5,-1,5,-1)
  },
  cone({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-16,14,v?-6:0,-22,16,14)
    R(K,-21,14,42,6)
    L(C,5,-8,2,8,2)
  },
  wheel({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    E(A,0,0,21)
    if(v){
      E(C,0,0,16)
      for(let i=0;i<4;i++){
        const x=Math.cos(i*.785)*17,y=Math.sin(i*.785)*17
        L(K,3,x,y,-x,-y)
      }
    }
    E(B,0,0,6)
  },
  clock({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    if(v)R(A,-21,-21,42,42)
    else E(A,0,0,22)
    E(C,0,0,16)
    for(let j=0;j<12;j++)E(K,13*Math.cos(j*.524),13*Math.sin(j*.524),.8)
    L(K,3,-7,-7,0,0,9,-4)
  },
  gear({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    for(let j=0;j<(v?8:12);j++){
      const t=j*Math.PI/(v?4:6)
      R(A,18*Math.cos(t)-4,18*Math.sin(t)-4,8,8)
    }
    E(A,0,0,17)
    E(C,0,0,8)
  },
  key({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    E(A,-10,-9,v?9:12)
    E(C,-10,-9,5)
    L(A,6,-5,-3,16,18)
    L(A,5,8,10,14,4,20,10)
  },
  hand({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    P(A,-18,18,-7,-2,18,-20,v?11:18,-6)
    E(B,-12,12,7)
    E(C,-12,12,3)
  },
  drum({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    R(A,-19,-10,38,22)
    E(A,0,10,19,9)
    E(v?C:A,0,-8,19,11)
    L(K,2,-18,0,-13,12,-8,3,0,14,7,4,13,12,18,0)
  },
  hat({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    if(v)E(A,0,0,16)
    else P(A,-20,6,-4,-17,6,-17,20,6)
    R(A,-23,5,46,8)
    L(C,2,-15,8,13,8)
  },
  oar({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    L(K,5,-19,20,18,-19)
    P(A,-22,17,-17,22,1,9,v?-8:-2,1,-9,-2)
    L(C,1,-17,16,-6,5)
  },
  spool({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    R(A,-13,-17,26,34)
    for(let y=-13;y<=13;y+=5)L(C,1,-12,y,12,y-2)
    for(let y of [-20,15])R(K,v?-22:-15,y,v?44:30,6)
  },
  roller({A,B,C,K,I,O,S,P,L,E,R,hatch},v){
    L(K,4,-17,-7,-17,6,17,6,17,-7)
    R(A,v?-21:-15,-19,v?42:30,18)
    L(C,2,-11,-15,10,-15)
    R(K,-4,6,8,16)
  }
}
