import s1 from './data/01_fish_market.js'
import s2 from './data/02_greenhouse.js'
import s3 from './data/03_pigeon_loft.js'
import s4 from './data/04_tram_depot.js'
import s5 from './data/05_botanist.js'
import s6 from './data/06_clockmaker.js'
import s7 from './data/07_harbor.js'
import s8 from './data/08_lacemakers.js'
import s9 from './data/09_printshop.js'
export const scenes=[s1,s2,s3,s4,s5,s6,s7,s8,s9]
export const getScene=id=>scenes.find(s=>s.id===id)
export default scenes
