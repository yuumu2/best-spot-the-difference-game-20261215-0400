import {carve} from './carve.js'
import {rng} from '../util/rng.js'
import {motifs} from './kinds/motifs.js'

function grid(w,h,draw){
  for(let y=0;y<560;y+=h)
    for(let x=0;x<616;x+=w)draw(x,y)
}
function scales({A,B,C,L,R}){
  grid(154,112,(x,y)=>{
    R(y%224?A:B,x,y,154,112)
    for(let j=0;j<6;j++)for(let i=0;i<6;i++){
      const u=x+i*25+(j%2)*10,v=y+j*18
      L(C,1.4,u,v,u+4,v+7,u+12,v+10,u+19,v+7,u+24,v)
    }
    L(C,4,x,y,x+154,y)
  })
}
function glazing({A,S,L,P}){
  grid(88,112,(x,y)=>{
    P(A,x,y,x+85,y,x+85,y+108,x,y+108)
    L(S,4,x,y,x+88,y+112)
    L(S,2,x+8,y+38,x+34,y+8)
  })
}
function feathers({A,B,L}){
  grid(56,64,(x,y)=>{
    L(A,3,x,y+61,x+46,y+2)
    for(let i=0;i<5;i++){
      const u=x+9+i*7,v=y+50-i*9
      L(i%2?A:B,2,u-3,v-18,u,v,u+17,v-3)
    }
  })
}
function wires({A,K,L,E}){
  for(let j=0;j<9;j++){
    const y=j*29
    L(A,2,0,y,190,y+46,410,y+63,616,y+5)
    L(K,1,0,y+94,616,y-60)
    for(let x=20;x<616;x+=82)E(K,x,y+23,3)
  }
  for(let i=-3;i<=3;i++)L(A,6,305+i*27,300,308+i*150,560)
  for(let y=355;y<560;y+=22)L(K,3,0,y,616,y)
}
function drawers({A,K,C,R,L}){
  grid(154,93,(x,y)=>{
    R(A,x+2,y+2,150,89)
    R(C,x+30,y+23,94,44)
    for(let i=0;i<3;i++)L(K,2,x+41,y+32+i*10,x+106-i*9,y+32+i*10)
    R(K,x+62,y+73,30,7)
  })
}
function gears({A,B,E,R}){
  grid(103,112,(x,y)=>{
    x+=50;y+=55
    for(let j=0;j<16;j++){
      const t=j*Math.PI/8
      R(A,x+43*Math.cos(t)-6,y+43*Math.sin(t)-6,12,12)
    }
    E(A,x,y,40)
    E(B,x,y,24)
    E(A,x,y,10)
  })
}
function harbor({I,S,O,K,L,P}){
  for(let i=0;i<6;i++){
    const y=16+i*15
    L(I,1,0,y,95,y+24,197,y+12,300,y-25)
    L(K,1,410,y-28,520,y+17,616,y-3)
  }
  for(let x=0;x<616;x+=47){
    const y=223+26*Math.sin(x)
    P(S,x,380,x,y,x+21,y-29,x+47,y,x+47,380)
    for(let j=4;j<45;j+=7){
      const u=x+j
      L(I,1.5,u,y+5,u-2,y+52,u+1,372)
      L(K,.9,u+2,y+17,u+3,y+40)
    }
    for(let j=0;j<6;j++)L(K,1,x+4+j*6,351,x+10+j*6,335)
    L(K,3,x,371,x+47,371)
    L(K,2,x+24,y,x+24,y+89)
  }
  for(let y=392;y<560;y+=9)for(let x=-40;x<616;x+=68){
    const u=x+22*Math.sin(y+x)
    L(y%2?I:O,3,u,y,u+14,y-3,u+32,y+2,u+57,y)
  }
}
function lace({A,B,L,E}){
  grid(77,70,(x,y)=>{
    for(let j=0;j<8;j++){
      const t=j*Math.PI/4
      E(A,x+38+22*Math.cos(t),y+35+22*Math.sin(t),9,10)
    }
    L(B,2,x,y+35,x+38,y,x+77,y+35,x+38,y+70,x,y+35)
  })
}
function print({A,C,K,L,R}){
  grid(77,70,(x,y)=>{
    R(A,x+3,y+3,70,64)
    L(C,5,x+19,y+53,x+19,y+16,x+54,y+16,x+54,y+33,x+19,y+33)
  })
  R(K,149,31,318,375)
  R(C,157,39,302,359)
  for(let j=0;j<10;j++)L(A,2,161,323+j*7,250,315+j*7,390,331+j*7,454,320+j*7)
}
const fields={scales,glazing,feathers,wires,drawers,gears,harbor,lace,print}
function gouges(ctx,scene){
  const random=rng(scene.id,'gouges')
  const {L,K,C}=carve(ctx,random,scene.dominantInk)
  for(let i=0;i<94;i++){
    const x=random()*616,y=random()*560,dir=i%2?1:-1
    for(let j=0;j<5;j++){
      const u=x+j*4,h=4+random()*12
      L(j%3?K:C,.65+random(),u,y,u+dir*h*.55,y-h)
    }
  }
}
export function drawField(ctx,scene){
  ctx.save()
  ctx.globalAlpha=scene.field==='harbor'?.47:.28
  fields[scene.field](carve(ctx,rng(scene.id,'field'),scene.dominantInk))
  ctx.globalAlpha=.13
  gouges(ctx,scene)
  ctx.restore()
  if(scene.field==='harbor'){
    const {L,K,C,I,O,P}=carve(ctx,rng(scene.id,'rigging'),'indigo')
    L(K,5,237,161,237,275)
    L(O,2,236,168,236,263)
    P(I,213,268,295,272,347,262,330,283,230,282)
    L(C,2,228,274,298,277,336,269)
  }
}

// Anchor each run at the addressed cell, keeping its neighbours stationary.
const runs={lantern:7,tassel:3,insulator:5,label:3,tooth:5,petal:4,loop:5,block:5,bar:3}
export function drawCounts(ctx,scene,counts){
  for(const d of scene.diffs){
    const cell=d.apply.countField
    if(!cell)continue
    const {field,cellIndex}=cell,w=d.drawnW
    for(let i=0;i<runs[field];i++){
      if(i===cellIndex&&counts.get(d.id)<0)continue
      ctx.save()
      const dx=(i-cellIndex)*(w+3)
      ctx.translate(d.cx+dx,d.cy-(field==='lantern'?dx*dx/290:0))
      const pen=carve(ctx,rng(scene.id,d.id+'-'+i),i%2?'ochre':scene.dominantInk)
      const {A,K,C,O,R,E,L,P}=pen
      if(field==='lantern'){
        L(K,1,0,-26,0,-9)
        ctx.scale(w/34,.55)
        motifs.lantern(pen,1)
      }else if(field==='tassel'){
        L(K,2,0,-21,0,-8)
        P(O,-4,-9,4,-9,8,11,-8,11)
        L(K,1,0,-3,0,10)
      }else if(field==='insulator'){
        R(K,-5,-11,10,22)
        for(let y=-10;y<10;y+=7)R(A,-11,y,22,5)
      }else if(field==='label'){
        R(C,-12,-12,24,24)
        for(let y=-6;y<=6;y+=6)L(K,2,-8,y,7,y)
      }else if(field==='petal'||field==='loop'){
        E(A,0,0,9,12)
        if(field==='loop')E(C,0,0,5,8)
      }else{
        R(A,-w/2,-11,w,22)
        if(field==='block')L(C,3,-4,7,0,-6,5,7)
        if(field==='bar')L(C,2,0,-8,0,8)
      }
      ctx.restore()
    }
  }
}
