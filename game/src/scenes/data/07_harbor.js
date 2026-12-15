import {compose,obj as o,I,O,S} from '../compose.js'
const objects=[
  o('house',535,251,I,3.6),o('house',410,269,S,2.7,1),
  o('mast',112,232,I,4.1),o('sail',204,239,O,3.7),
  o('stall',48,280,S,2.8),o('boat',161,494,I,3.9),
  o('boat',497,490,O,4.5,1),o('net',320,475,S,2.1),
  o('child',203,387,S,1.65),o('lantern',480,313,O,1.45),
  o('child',402,372,I,1.8,1,true),o('basket',112,386,O,1.4),
  o('gull',323,140,I,0.85),o('fish',266,388,O,1.2),
  o('window',516,273,O,1.05),o('lantern',584,345,S,1.35,1),
  o('kite',234,84,I,1.18),o('moon',376,62,O,1.35),
  o('flag',135,179,O,1),o('rope',290,226,I,1.38),
  o('cowl',431,173,I,1),o('shutter',561,231,S,1),
  o('hat',203,345,I,1),o('drum',345,358,O,1.25),
  o('oar',155,468,S,1.05),o('fish',305,474,I,0.86),
  o('letter',542,498,I,0.82),o('mast',261,244,I,2.5,1)
]
export default compose(7,'Harbor Lantern Festival','harbor',I,objects,[
  ['Count',{x:74,y:80,drawnW:16},'lanterns on the left string: 7 → 6',0,22,34],
  ['Flip',16,'kite tail curls the other way',null,62],
  ['Recolor',17,'moon ochre → sage',S,68],
  ['Addition',o('gull',517,77,I,1.25),'extra gull',null,64,54],
  ['Shift',18,'harbor flag slid down the mast',[0,44],54,98],
  ['Omission',19,'mast stay-rope missing',null,70],
  ['Recut',20,'chimney cowl round → square',1,52],
  ['Recut',21,'shutter slats horizontal → vertical',1,52],
  ['Addition',o('basket',55,370,O),'basket at the stall foot',null,54],
  ['Recolor',22,"child's hat indigo → ochre",O,52],
  ['Flip',23,'drum emblem mirrored',null,64],
  ['Count',{x:480,y:359,drawnW:16},'lantern tassels: 3 → 2',1,38,36],
  ['Shift',24,'oar moved to the other gunwale',[22,36],76,90],
  ['Shift',25,'fish moved within the net',[30,0],76,44],
  ['Recut',26,'boat-name letter "R" → "P"',1,44]
])
