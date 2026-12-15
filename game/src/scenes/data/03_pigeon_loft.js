import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('house',89,313,S,5.2),o('house',331,345,I,6.5,1),o('house',547,308,O,4.6),
  o('cowl',372,133,O,2.1),o('window',316,331,S,2.4),
  o('window',66,296,O,1.7,1),o('window',571,317,I,1.6),
  o('crate',293,504,S,3.8),o('crate',58,508,I,3.5),
  o('pigeon',65,442,I,1.6),o('pigeon',260,445,O,1.45,1,true),
  o('pigeon',324,448,S,1.4),o('cat',546,462,O,2),
  o('gull',176,145,I,1.2),o('pigeon',131,78,I,1.15),
  o('moon',310,62,S,1.2),o('gull',510,73,I,1.15),
  o('cowl',92,205,O,1.1),o('pigeon',442,216,S,1.15),
  o('pigeon',174,347,O,1.1,1),o('shutter',472,359,I,1.12),
  o('basket',146,486,S,1),o('pigeon',418,483,I,1.2)
]
export default compose(3,'Rooftop Pigeon Loft','feathers',I,objects,[
  ['Recolor',14,'the flying pigeon turns ochre',O],
  ['Omission',15,'the moon disappears'],
  ['Shift',16,'the gull drops lower',[0,32],58,90],
  ['Recolor',17,'the chimney cap turns sage',S],
  ['Recut',18,'the pigeon raises its wing',1],
  ['Omission',19,'the ochre pigeon leaves the roof'],
  ['Addition',o('pigeon',317,349,I,1.1),'a pigeon fills the window'],
  ['Recolor',20,'the right shutter turns sage',S],
  ['Addition',o('fish',70,495,O,1.15),'a fish appears on the crate'],
  ['Omission',22,'the pigeon beside the cat is gone']
])
