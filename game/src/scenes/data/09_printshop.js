import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('cabinet',46,290,S,3.2),o('cabinet',575,285,I,3.5,1),
  o('desk',307,458,O,6.7),o('child',83,378,I,2.6),
  o('child',536,380,S,2.55,1),o('book',154,420,S,2.1),
  o('book',151,392,I,1.9,1),o('pot',463,403,I,1.65),
  o('lamp',52,133,O,1.65),o('lamp',563,128,S,1.65,1),
  o('roller',374,418,I,1.55),o('cat',553,491,O,1.6),
  o('book',75,59,I,.9),o('moon',224,98,O,.95),o('gull',376,86,I,.95),
  o('roller',535,58,S,.88),o('sail',211,219,S,.95),o('boat',372,228,I,.96),
  o('book',537,230,O,.88),o('hat',83,311,O,.9),o('fish',202,343,S,.9),
  o('roller',513,350,I,.88),o('cup',129,489,S,.88),o('book',300,484,I,.95),
  o('key',459,490,O,.9)
]
export default compose(9,'The Printshop','print',I,objects,[
  ['Omission',12,'the high ledger disappears',null,48],
  ['Recolor',13,'the printed sun turns sage',S,50],
  ['Flip',14,'the printed gull turns back',null,50],
  ['Shift',15,'the hanging roller moves left',[-30,0],78,48],
  ['Count',{x:74,y:205,drawnW:16},'one type block is missing',0,72,36],
  ['Recut',16,'the printed sail becomes square',1,50],
  ['Recut',17,'the printed hull gains a cabin',1,50],
  ['Recolor',18,'the shelf book turns sage',S,48],
  ['Addition',o('roller',71,368,O,.9),'the printer holds a new roller',null,48],
  ['Shift',20,'the printed fish swims right',[30,0],78,48],
  ['Count',{x:384,y:342,drawnW:16},'one wave crest is gone',1,72,36],
  ['Flip',21,'the ink roller handle changes sides',null,48],
  ['Addition',o('pot',201,485,I,.9),'a pot appears under the press',null,48],
  ['Recut',23,'the ledger opens into two pages',1,50],
  ['Shift',24,'the key moves left',[-32,0],80,48]
])
