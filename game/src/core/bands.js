import { BANDS } from '../config/sets.js'
export const bandAt=y=>BANDS[Math.floor(y/140)]
export function bandRows(diffs,found) {
  return BANDS.map(band=>{
    const group=diffs.filter(d=>d.band===band)
    const sealed=group.filter(d=>found.has(d.id)).length
    return {band,sealed,total:group.length,pulled:sealed===group.length}
  })
}
