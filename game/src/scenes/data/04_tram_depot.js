import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('house',58,289,I,4.3),o('house',532,269,S,5,1),o('house',305,262,O,3.5),
  o('tram',172,360,I,5.4),o('tram',466,372,O,4.8,1),
  o('mast',184,154,S,4),o('mast',422,150,I,4.1),
  o('child',90,450,S,2),o('child',371,445,O,2.4,1),
  o('lamp',224,211,O,1.2),o('lamp',390,207,S,1.2,1),
  o('cat',580,465,I,1.45),o('moon',83,67,O),o('flag',279,99,S),
  o('lamp',121,216,O),o('window',317,227,S),o('cowl',513,178,I),
  o('window',184,348,O),o('flag',504,346,I),o('cat',241,477,S),
  o('lamp',470,492,O),o('book',305,508,I)
]
export default compose(4,'Night Tram Depot','wires',I,objects,[
  ['Recolor',12,'the night moon turns sage',S],
  ['Flip',13,'the signal flag points left'],
  ['Count',{x:515,y:66,drawnW:22},'one insulator drops from the wire',0,68,36],
  ['Omission',14,'the depot lamp goes missing'],
  ['Recut',15,'the depot window gains an arch',1],
  ['Shift',16,'the roof vent slides right',[38,0],92,54],
  ['Recut',17,'the tram window becomes arched',1],
  ['Addition',o('lamp',338,358,S),'a lamp hangs between the cars'],
  ['Recolor',18,'the tram pennant turns sage',S],
  ['Addition',o('basket',86,490,O),'a basket appears by the passenger'],
  ['Shift',19,'the cat walks left',[-34,0],88,54],
  ['Omission',20,'the platform lamp is gone']
])
