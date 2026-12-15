import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('desk',310,382,O,6),o('plant',43,243,S,3.7),o('plant',578,279,S,4.5,1),
  o('plant',199,164,I,2.4,1),o('plant',417,172,S,2.7),
  o('lamp',308,189,O,2),o('book',359,323,I,1.7),
  o('cat',491,433,S,2,1),o('basket',62,470,O,2.2),
  o('plant',248,500,S,2,1),o('cup',206,337,I,1.4),
  o('plant',538,124,O,1.5),o('plant',110,396,I,2.1,1),
  o('moon',103,81,O,1.1),o('lamp',286,71,I,1.16),o('plant',469,60,S,1.2),
  o('cup',159,248,O,1.1),o('plant',474,245,S,1.1,1),
  o('pot',291,348,S,1.2),o('cup',502,356,O,1),
  o('cat',156,481,I,1.1),o('book',402,485,O,1.1)
]
export default compose(2,'Greenhouse Tea','glazing',S,objects,[
  ['Omission',13,'the sun vanishes behind the glass'],
  ['Recolor',14,'the hanging lamp turns ochre',O],
  ['Recolor',15,'the high leaves turn indigo',I],
  ['Omission',16,'a cup is missing beside the fern'],
  ['Shift',17,'the small fern slides left',[-40,0],96,56],
  ['Addition',o('cup',95,363,S,1.1),'a green cup appears among the leaves'],
  ['Recut',18,'the teapot becomes tall and narrow',1],
  ['Recolor',19,'the right cup turns indigo',I],
  ['Omission',20,'the cat under the leaves is gone'],
  ['Addition',o('pot',542,490,I,1.1),'a second teapot sits on the floor']
])
