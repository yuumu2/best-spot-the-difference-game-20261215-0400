import { rng } from '../util/rng.js'
import { tools } from './carve.js'
import { motifs } from './kinds/motifs.js'
import { vessels } from './kinds/vessels.js'
import { objects } from './kinds/objects.js'

// Each tile has its own identity, including the fragments crossing the trim.
function repeat(ctx,scene,w,h,draw,stagger=true) {
  let index=0
  for(let row=0;row*h<560+h;row++) {
    for(let x=0;x<616+w;x+=w) {
      const t=tools(ctx,rng(scene.id,'tile'+index++),scene.dominantInk)
      ctx.save()
      ctx.translate(x-(stagger&&row%2?w/2:0)+t.jitter(),row*h+t.jitter())
      draw(t,row,index)
      ctx.restore()
    }
  }
}

const fields={
  scales(ctx,s) {
    repeat(ctx,s,40,17,({line,i,hatch},row,n)=>{
      line('M-20 -4Q0 24 20 -4M-14 -3Q0 15 14 -3',i,1.25)
      if(n%3===0) hatch(-6,4,4,4,3,i)
    })
  },
  glazing(ctx,s,t) {
    repeat(ctx,s,86,112,({line,i,hatch},row,n)=>{
      line('M0 112V0H86M5 112V5H86',i,2.2)
      line('M6 45L39 6M7 62L55 6M55 108L82 75',i,1)
      if(n%2) hatch(12,90,4,28,6,i,22)
    },false)
    t.line('M0 176L308 0L616 176M0 186L308 10L616 186',t.k,4)
  },
  feathers(ctx,s) {
    repeat(ctx,s,50,42,({line,i,hatch})=>{
      line('M-18 22Q-24 -6 16 -20Q21 8 -18 22ZM-20 25L10 -13',i,1.6)
      hatch(-14,11,6,12,4,i,-2)
      line('M-9 13L6 6M-5 6L11 -1M1 -2L13 -8',i,1)
    })
  },
  wires(ctx,s,{line,i,k,p,block}) {
    block(-2,-2,620,316,i,0)
    for(let j=0;j<8;j++) {
      line('M-10 '+(j*29)+'Q270 '+(210+j*22)+' 625 '+(j*17),p.cream,1.4)
      line('M'+(j*90)+' 0L'+(580-j*87)+' 272',k,2)
    }
    for(let x=-300;x<850;x+=110) line('M305 300L'+x+' 570',i,4)
    for(let y=405;y<570;y+=24) line('M0 '+y+'h616',k,1.5)
  },
  labels(ctx,s) {
    repeat(ctx,s,96,54,({block,line,i,c,hatch},row,n)=>{
      block(1,1,94,52,c,1.3)
      block(15,9,66,28,i,.9)
      block(18,12,60,21,c,0)
      hatch(22,28,5+n%7,11,4,i,1)
      line('M39 43h18',i,4)
    },false)
  },
  teeth(ctx,s) {
    repeat(ctx,s,80,70, t=>{
      t.ctx.scale(1.52,1.52)
      motifs.gear(t,1)
    })
  },
  harbor(ctx,s,{block,shape,line,i,c,k,p,hatch}) {
    // Sweeping cloud banks above stepped quays and the breakwater.
    for(let x=-60;x<700;x+=174) {
      const y=18+((x+60)/174%2)*94
      line('M'+x+' '+y+'q35 9 60 0t80 0m-108 7h73',i,1.6)
      hatch(x+42,y+15,12,4,5,i,6)
    }
    shape('M0 250L60 214L133 262L268 173L381 238L526 146L616 196V432H0Z',p.sage,2)
    for(let x=0;x<616;x+=34) {
      const y=265+Math.sin(x/33)*25
      block(x,y,33,125,c,2)
      block(x+7,y+10,14,24,i,1)
      hatch(x+2,y+70,5,30,5,i)
    }
    block(-4,390,624,48,p.ochre,3)
    for(let y=397;y<434;y+=9) line('M0 '+y+'h616',k,1.6)
    block(-3,428,624,136,i,0)
    for(let j=0;j<11;j++) for(let x=-40;x<640;x+=93) {
      const y=435+j*12
      line('M'+(x+(j%3)*19)+' '+y+'q18 -6 36 0t36 0',j%3?c:p.ochre,2)
      line('M'+(x+18)+' '+(y+4)+'h24',c,1)
    }
    line('M-4 35Q74 99 164 32T337 33T620 23',k,2.6)
    line('M285 0Q451 173 623 62',i,2)
    for(const [j,x] of [306,341,415,451,574,608].entries()) {
      ctx.save()
      ctx.translate(x,17+1.04*(x-285)-.0025*(x-285)**2+14)
      ctx.scale(.59,.59)
      objects.lantern(tools(ctx,rng(s.id,'festoon'+j),j%2?'ochre':'sage'),j%2)
      ctx.restore()
    }
    line('M109 139L261 197M109 139L8 330M449 269L480 284L509 256',k,2)
    line('M255 299L320 255L342 259',k,3)
  },
  lace(ctx,s) {
    repeat(ctx,s,66,54,(t,row,n)=>{
      t.line('M-33 0Q0 -54 33 0Q0 54 -33 0Z',t.i,1.5)
      t.ctx.scale(.92,.92)
      motifs.lace(t,n%2)
    })
  },
  print(ctx,s,t) {
    repeat(ctx,s,64,43,({line,i,hatch})=>{
      line('M-30 -19h60v38h-60Z',i,1.6)
      hatch(-23,11,8,21,6,i,3)
    })
    t.block(122,22,370,366,t.i,5)
    t.block(134,34,346,342,t.c,2)
    t.block(144,44,326,322,t.c,2)
    t.shape('M145 203L203 148L266 193L338 120L469 201V261H145Z',t.p.sage,2)
    for(let j=0;j<8;j++) t.line('M146 '+(252+j*11)+'q20 -9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0',t.i,2)
    ctx.save()
    ctx.translate(302,258)
    ctx.scale(3.4,3.4)
    vessels.boat(t,0)
    ctx.restore()
    t.line('M248 249V121L335 214L248 227',t.k,4)
    t.hatch(257,213,11,33,5,t.i)
  }
}

export function drawField(ctx,scene) {
  fields[scene.field](ctx,scene,tools(ctx,rng(scene.id,'ground'),scene.dominantInk))
}

// Foreground trim stays legible even where it crosses a cabinet or sail.
export function drawCounts(ctx,scene,counts=new Map()) {
  for(const d of scene.diffs) {
    const cell=d.apply.countField
    if(!cell) continue
    const index=cell.cellIndex
    const delta=counts.get(d.id)??0
    const width=d.drawnW, half=width/2
    const harbor=cell.field==='harbor'
    const total=harbor?(index?3:7):4
    const spacing=harbor?(index?19:21):width+4
    for(let j=0;j<total;j++) {
      if(delta<0&&j===Math.floor(total/2)) continue
      const t=tools(ctx,rng(scene.id,'cell'+d.id+'-'+j),j%2?scene.dominantInk:'ochre')
      const {line,oval,block,hatch,i,k,c}=t
      ctx.save()
      ctx.translate(d.cx+(j-(total-1)/2)*spacing,d.cy)
      switch(cell.field) {
        case 'harbor':
          if(index===0) {
            ctx.translate(0,-2.6*(j-3)**2)
            ctx.scale(width/(j%2?28:32),.64)
            objects.lantern(t,j%2)
          } else {
            line('M0 -16V-4',k,2)
            t.shape('M-3 -6H3L'+half+' 14H-'+half+'Z')
            line('M0 0V11',c,1)
          }
          break
        case 'wires':
          line('M0 -16V15',c,2)
          for(const y of [-7,0,7]) oval(0,y,half,4,t.p.ochre,1)
          break
        case 'labels':
          block(-half,-12,width,24,c,2)
          hatch(-7,6,5,13,3,i,0)
          break
        case 'teeth':
          block(-half,-12,width,25,i,2)
          line('M-3 -8V7',c,2)
          break
        case 'lace':
          oval(0,0,half,13,i,1.6)
          oval(0,0,3,8,c,1)
          break
        case 'print':
          if(index) t.shape('M-'+half+' 10Q-7 -13 '+half+' -9Q-2 -1 '+half+' 10Z')
          else block(-half,-12,width,24,i,2)
          break
      }
      ctx.restore()
    }
  }
}
