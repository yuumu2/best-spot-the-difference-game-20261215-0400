import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('house',83,277,I,5.6),o('house',545,277,O,5.8,1),
  o('window',68,240,S,2.35,1),o('window',530,236,I,2.5),
  o('stall',311,307,S,4),o('child',176,384,O,2.7,1),
  o('child',449,380,I,2.6),o('desk',310,469,O,4.5),
  o('basket',69,473,S,1.9),o('plant',562,445,S,2.3,1),
  o('lace',151,117,S,1.4),o('lace',469,117,I,1.4,1),
  o('lace',76,68,O,.85),o('lace',226,82,I,.85),o('lace',379,65,S,.85),
  o('shutter',70,215,O,.9),o('lace',211,206,I,.9),o('lace',397,212,O,.85),
  o('basket',95,355,I,.94),o('lace',235,344,O,.9),o('hat',449,314,S,.94),
  o('cat',146,491,I,.95),o('book',309,475,S,.85),o('cup',484,482,O,.9)
]
export default compose(8,"Lacemakers' Alley",'lace',O,objects,[
  ['Recut',12,'the left rosette gains two petals',1,46],
  ['Recolor',13,'the blue rosette turns sage',S,46],
  ['Shift',14,'the green flower moves right',[32,0],78,46],
  ['Count',{x:537,y:79,drawnW:16},'one loop is missing from the trim',0,72,36],
  ['Recut',15,'the left slats run vertically',1,48],
  ['Omission',16,'a blue lace flower is gone',null,48],
  ['Recolor',17,'the gold flower turns indigo',I,46],
  ['Addition',o('lace',540,218,S,.9),'a green rosette fills the window',null,48],
  ['Shift',18,'the work basket moves left',[-32,0],82,50],
  ['Recut',19,'the lower flower gains two petals',1,48],
  ['Count',{x:359,y:350,drawnW:16},'one knot is missing below the awning',1,70,36],
  ['Addition',o('cup',537,343,I,.92),'a cup appears beside the maker',null,50],
  ['Flip',21,'the cat looks the other way',null,50],
  ['Shift',22,'the pattern book slides right',[34,0],80,46],
  ['Flip',23,'the cup handle changes sides',null,48]
])
