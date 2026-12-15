import {compose} from '../scenes/compose.js'
import {rng} from '../util/rng.js'
import {INKS,WIDTH,HEIGHT} from '../config/rates.js'
import {drawField,drawCounts} from './fields.js'
import {carve} from './carve.js'
import {vessels} from './kinds/vessels.js'
import {creatures} from './kinds/creatures.js'
import {structures} from './kinds/structures.js'
import {objects as props} from './kinds/objects.js'
import {motifs} from './kinds/motifs.js'

const kinds={...vessels,...creatures,...structures,...props,...motifs}
export function drawScene(ctx,scene,variant='master'){
  const {objects,counts}=compose(scene,variant)
  ctx.save()
  ctx.beginPath()
  ctx.rect(0,0,WIDTH,HEIGHT)
  ctx.clip()
  ctx.fillStyle=INKS.cream
  ctx.fillRect(0,0,WIDTH,HEIGHT)
  ctx.lineJoin='round'
  ctx.lineCap='round'
  drawField(ctx,scene)
  const scenery=(scene.scenery??[]).map((o,i)=>({...o,index:'dock'+i}))
  for(const o of [...objects,...scenery]){
    ctx.save()
    ctx.translate(o.x,o.y)
    ctx.scale(o.flip?-o.scale:o.scale,o.scale)
    // Preserve the original proof-only carving seeds after extending the base art.
    const seed=o.index>=scene.objects.length?o.index-(scene.id===7?5:4):o.index
    kinds[o.kind](carve(ctx,rng(scene.id,seed),o.ink),o.variant)
    ctx.restore()
  }
  drawCounts(ctx,scene,counts)
  ctx.restore()
}
