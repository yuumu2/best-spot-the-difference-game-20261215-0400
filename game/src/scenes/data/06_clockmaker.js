import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('clock',157,224,I,4.7),o('clock',459,235,O,5,1),
  o('desk',314,442,S,6.9),o('lamp',302,298,I,2.4),
  o('gear',37,247,O,1.5),o('gear',574,260,S,2),
  o('gear',210,361,I,1.6,1),o('book',406,382,O,1.9),
  o('cup',543,421,S,1.5),o('gear',338,491,I,1.7),
  o('gear',47,456,O,2,1),o('clock',309,145,S,1.9),
  o('gear',125,76,O),o('lamp',494,84,I),
  o('clock',134,223,O),o('gear',472,204,S),
  o('cup',80,354,I),o('gear',297,376,O),o('clock',526,334,S),
  o('key',170,481,O),o('book',449,474,I),o('gear',581,510,I,1.3)
]
export default compose(6,"Clockmaker's Bench",'teeth',O,objects,[
  ['Recut',12,'the top gear gains four teeth',1],
  ['Count',{x:307,y:60,drawnW:22},'one tooth is missing from the rack',0,72,36],
  ['Omission',13,'the hanging shade is gone'],
  ['Flip',14,'the small clock hands are mirrored'],
  ['Addition',o('key',304,213,O),'a winding key hangs between clocks'],
  ['Recolor',15,'the right gear turns indigo',I],
  ['Shift',16,'the cup slides right',[40,0],94,54],
  ['Omission',17,'the loose cog is missing'],
  ['Recut',18,'the small clock gets a square case',1],
  ['Recolor',19,'the winding key turns sage',S],
  ['Addition',o('gear',285,486,O),'a loose cog appears below the bench'],
  ['Shift',20,'the ledger slides left',[-38,0],92,54]
])
