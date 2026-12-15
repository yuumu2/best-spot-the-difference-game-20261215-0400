import { bandAt } from '../core/bands.js'
export const I='indigo', O='ochre', S='sage'
export const obj=(kind,x,y,ink,scale=1,variant=0,flip=false)=>({kind,x,y,ink,scale,variant,flip})
export function compose(id,name,field,dominantInk,objects,changes) {
  const serial={A:0,B:0,C:0,D:0}
  const diffs=changes.map(([type,target,line,value,w=60,h=w],index)=>{
    const o=typeof target==='number'?objects[target]:target
    let cx=o.x,cy=o.y,apply
    switch(type) {
      case 'Omission': apply={removeObject:target}; break
      case 'Addition': apply={addObject:o}; break
      case 'Recolor': apply={recolorObject:target,ink:value}; break
      case 'Recut': apply={recutObject:target,variant:value}; break
      case 'Flip': apply={flipObject:target}; break
      case 'Shift': {
        const [dx,dy]=value
        cx+=dx/2
        cy+=dy/2
        apply={shiftObject:target,dx,dy}
        break
      }
      case 'Count': apply={countField:{field,cellIndex:value,delta:-1}}; break
      default: throw Error('Unknown change '+index)
    }
    const band=bandAt(cy)
    const diff={id:band+(++serial[band]),band,xPct:Math.round(cx/616*100),cx,cy,w,h,type,line,apply}
    if(type==='Count') diff.drawnW=target.drawnW
    return diff
  })
  return {id,name,setIndex:Math.floor((id-1)/3),field,dominantInk,objects,diffs}
}
