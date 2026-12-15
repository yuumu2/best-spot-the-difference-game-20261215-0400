import {BANDS} from '../config/rates.js'
export const bandAt=y=>BANDS[Math.floor(y/140)]
export class Bands {
  constructor(diffs){
    this.rows=BANDS.map(band=>({band,ids:diffs.filter(d=>d.band===band).map(d=>d.id)}))
    this.pulled=new Set()
  }
  check(band,found){
    const row=this.rows.find(r=>r.band===band)
    if(this.pulled.has(band)||!row.ids.every(id=>found.has(id)))return false
    this.pulled.add(band)
    return true
  }
}
