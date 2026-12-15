import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('stall',140,228,I,5.5),o('stall',463,246,S,5,1),
  o('crate',94,440,O,3.8),o('crate',313,436,I,4),o('crate',519,452,S,3.6),
  o('child',300,246,O,2.9),o('basket',208,306,S,1.8),
  o('fish',44,422,S,1.35),o('fish',144,417,I,1.5,1),o('fish',309,424,O,1.6),
  o('fish',495,430,I,1.5,1),o('fish',555,462,O,1,0,true),
  o('gull',204,99,S,1.3,1),o('cat',384,309,I,1.8,1),
  o('moon',79,68,O,1.2),o('gull',313,64,I,1.1),o('flag',526,87,O,1.2),
  o('lantern',116,227,O,1.2),o('fish',472,237,I,1.2,0,true),
  o('basket',70,344,S,1.1),o('fish',277,342,S,1.15),
  o('cat',192,495,I,1),o('basket',393,486,O,1.1)
]
export default compose(1,'Fish Market at Dawn','scales',I,objects,[
  ['Recolor',14,'the dawn sun turns sage',S],
  ['Omission',15,'the high gull is gone'],
  ['Addition',o('gull',432,72,S,1.1),'a gull joins the flock'],
  ['Recolor',17,'the stall lantern turns indigo',I],
  ['Recut',18,'the fish grows a spiny fin',1],
  ['Omission',19,'the left basket is gone'],
  ['Recolor',20,'the green catch turns ochre',O],
  ['Addition',o('fish',517,352,O,1.2),'another fish lies above the crate'],
  ['Shift',21,'the cat edges to the right',[36,0],90,54],
  ['Omission',22,'the last basket is gone']
])
