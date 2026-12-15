export function compose(scene,variant='master'){
  const objects=scene.objects.map((o,index)=>({...o,index}))
  const counts=new Map()
  for(const {id,apply:a} of scene.diffs){
    if(a.countField)counts.set(id,variant==='proof'?a.countField.delta:0)
    if(variant!=='proof')continue
    if('removeObject' in a)objects[a.removeObject]=null
    if(a.addObject)objects.push({...a.addObject,index:objects.length})
    if('recolorObject' in a)objects[a.recolorObject].ink=a.ink
    if('recutObject' in a)objects[a.recutObject].variant=a.variant
    if('shiftObject' in a){
      const o=objects[a.shiftObject]
      o.x+=a.dx
      o.y+=a.dy
    }
    if('flipObject' in a){
      const o=objects[a.flipObject]
      o.flip=!o.flip
    }
  }
  return {objects:objects.filter(Boolean),counts}
}
