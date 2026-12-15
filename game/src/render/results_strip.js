import { button,buttons,label,ui } from './layout.js'
export function resultsStrip(ctx,s) {
  const last=!s.hasNext
  if(!last) button(ctx,buttons.bank,'BANK '+s.bank,s.remaining>0)
  button(ctx,buttons.next,last?'FINISH':'NEXT  ›')
  const allocation=last?'CASH ALL ':('BANK '+s.bank+'  ·  CASH ')
  label(ctx,allocation+(s.remaining-s.bank)+'  +'+s.ledger.cash,1149,686,15,ui.indigo,'center',224)
  label(ctx,s.left?'PRINT FIXED':last?'EDITION COMPLETE':'PULLED CLEAN',1149,706,14,ui.red,'center')
  label(ctx,s.ledger.expansion,343,711,13,ui.soot,'left',678)
}
