import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('cabinet',144,294,S,5.8),o('cabinet',462,298,O,5.9,1),
  o('desk',313,469,I,5.2),o('plant',311,258,S,3.35,1),
  o('book',201,393,O,1.85),o('book',193,420,S,1.9,1),
  o('lamp',548,411,I,1.9),o('plant',55,421,S,2.3),
  o('pot',434,422,O,1.85),o('plant',199,96,S,1.7,1),
  o('plant',410,98,I,1.9),o('cup',377,425,O,1.1),
  o('plant',78,81,S),o('book',300,61,O),
  o('plant',101,216,I),o('lamp',301,190,O),o('pot',525,226,S),
  o('plant',82,331,O),o('book',301,354,S),o('cup',520,339,I),
  o('cat',170,492,O),o('plant',456,493,S)
]
export default compose(5,"Botanist's Cabinet",'labels',S,objects,[
  ['Recut',12,'the upper sprig grows pointed leaves',1],
  ['Omission',13,'the high book disappears'],
  ['Addition',o('lamp',533,85,O),'a lamp appears on the cabinet'],
  ['Recolor',14,'the left specimen turns ochre',O],
  ['Shift',15,'the central lamp moves right',[36,0],90,54],
  ['Recut',16,'the specimen pot becomes taller',1],
  ['Flip',17,'the ochre sprig leans the other way'],
  ['Omission',18,'the green notebook is gone'],
  ['Recolor',19,'the specimen cup turns sage',S],
  ['Shift',20,'the cat moves left',[-40,0],94,54],
  ['Count',{x:298,y:481,drawnW:22},'one drawer label is missing',0,70,32],
  ['Addition',o('book',543,489,I),'a notebook appears by the plant']
])
