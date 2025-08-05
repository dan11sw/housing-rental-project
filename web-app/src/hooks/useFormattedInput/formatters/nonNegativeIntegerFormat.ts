import {Formatter} from "../Formatter";
import {Utils} from "src/utils/utils";
import inRange = Utils.inRange
import fitRange = Utils.fitRange;
import {FormatterUtils} from "../formatterUtils";
import char = FormatterUtils.char;
import isDigit = FormatterUtils.isDigit;

export const nonNegativeIntegerFormat: Formatter<string> = (
  old: { value: string, cursorStart: number, cursorEnd: number},
  now: { value: string, cursorStart: number, cursorEnd: number},
) => {
  
  let o = { v: old.value, s: old.cursorStart, e: old.cursorEnd }
  let n = { v: now.value, s: now.cursorStart, e: now.cursorEnd }
  
  type StringPiece = { v: string, s: number, e: number }
  let oldPiece: StringPiece
  let newPiece: StringPiece
  /*{
    let first = 0 // индекс первого несовпадающего символа
    let last = n.v.length // индекс+1 последнего несовпадающего символа новой строки
    let shift = o.v.length - n.v.length // o.v[i с конца] + shift => n.v[i с конца]
    for (let i = 0; ; i++) {
      if (i===n.v.length || i===o.v.length || char(n.v,i)!==char(o.v,i)){
        first = i
        break
      }
    }
    for (let oi = o.v.length-1, ni = n.v.length-1; ; oi--, ni--) {
      if (oi===first-1 || ni===first-1 || char(n.v,ni)!==char(o.v,oi)){
        last = ni+1
        break
      }
    }
  
    let oldValue = o.v.substring(first, last+shift)
    let newValue = n.v.substring(first, last)
    
    // s & e могут быть определены неправильно, если например 8888 стало 888,
    // но это не мешает правильно определить action
    oldPiece = { v: oldValue, s: first, e: last+shift }
    newPiece = { v: newValue, s: first, e: last }
  }*/
  { // detect the value change
    let s // индекс первого символа интервала
    let e // v.length - e - 1  => индекс последнего символа интервала
    let dLen = o.v.length - n.v.length // iNew + dLen => iOld
    for (let i = 0; ; i++) {
      if (i===n.v.length || i===o.v.length || char(n.v,i)!==char(o.v,i)){
        s = i
        break
      }
    }
    for (let i = n.v.length-1; ; i--) {
      if (i===-1 || i+dLen===-1 || char(n.v,i)!==char(o.v,i+dLen)){
        e = n.v.length - i - 1
        break
      }
    }
    //console.log('s e dLen 1', s,e,dLen)
    
    if (dLen<0 && inRange(n.v.length-e-1, n.e-1, s-dLen-1)) {
      //console.log('range 1',n.v.length-e-1, n.e-1, s-dLen-1)
      e = (n.v.length-(n.e-1))-1
      s = (n.e-1)+dLen+1
    } else if (dLen>0 && inRange(n.v.length-e-1, n.e-1, s)) {
      //console.log('range 2',n.v.length-e-1, n.e-1, s-dLen-1)
      e = n.v.length-(n.e-1)-1
      s = (n.e-1)+1
    }
    //console.log('s e dLen 2', s,e,dLen)
    
    // s & e могут быть определены неправильно, если например 8888 стало 888,
    // но это не мешает правильно определить action
    oldPiece = { v: o.v.substring(s, o.v.length-e), s: s, e: o.v.length-e }
    newPiece = { v: n.v.substring(s, n.v.length-e), s: s, e: n.v.length-e }
  }
  
  //console.log('pieces',{ oldPiece, newPiece })
  
  let action: 'delete'|'replace' = 'replace'
  {
    if (
      oldPiece.v.length===1 && newPiece.v.length===0
      && o.s===o.e && n.s===n.e && o.s===n.s
      && o.s===oldPiece.s && n.s===newPiece.s
    ) action = 'delete'
  }
  
  //console.log('data', { first, last, shift, oldPiece, newPiece, action })
  
  type Char = {
    pos: number
    char: string
    type: 'data'|'divider'|'trash'|'empty'
  }
  type Cursor = {
    pos: number
    cursor: 'start'|'end'
    stick: 'left'|'right'
    shift: number // shift from stick
    left: Char
    right: Char
  }
  
  let parts: any[] = [{ pos: -1, char: '', type: 'empty' }]
  
  /*
    ● в зависимости от action прикрепляем курсор к первому левому/правому data/empty-символу
    ● сохранить курсор в отдельную переменную
    ● дать ему свойства left: Char & right: Char, чтобы всегда знать где он находится
    ● очистить строку (оставить только data & empty)
    ● форматировать строку, обновить индексы у data & empty
    ● вычислить положение курсора с проверкой, что он не выходит за границы left & right
    ● profit
   */
  
  {
    const cursorStick = action==='delete' ? 'right' : 'left'
    for (let i = -1; i < n.v.length; i++) {
      if (i>=0){
        if (isDigit(n.v[i])) parts.push({ pos: i, char: n.v[i], type: 'data' })
        else if (n.v[i]===' ') parts.push({ pos: i, char: n.v[i], type: 'divider' })
        else parts.push({ pos: i, char: n.v[i], type: 'trash' })
      }
      if (n.s-1===i) {
        parts.push({
          pos: i,
          cursor: 'start',
          stick: cursorStick,
          shift: null
        })
      }
      if (n.e-1===i) {
        parts.push({
          pos: i,
          cursor: 'end',
          stick: cursorStick,
          shift: null
        })
      }
    }
    parts.push({ pos: n.v.length, char: '', type: 'empty' })
  }
  
  //console.log('parts',parts)
  
  
  /*{
    const maxDigits = 15
    let dataPartsCnt = 0
    let start = null as number|null
    let end = null as number|null
    
    parts.forEach((it,i)=>{
      if (it.type==='data') dataPartsCnt++
      else if (it.cursor==='start' && it.stick==='left') start = i
      else if (it.cursor==='end' && it.stick==='right') end = i
    })
    
    if (dataPartsCnt>maxDigits){
      let needToDelete = dataPartsCnt-maxDigits
      const prevLen = parts.length
      if (start) {
      
      }
    }
  }*/
  
  
  
  // can be empty string
  const rawValueStr = parts.filter(it=>it.type==='data').map(it=>it.char as string).join('')
  const rawValueNum = rawValueStr ? +rawValueStr : null
  
  //console.log('rawValue',rawValueStr,rawValueNum)
  
  let cursorS: Cursor
  let cursorE: Cursor
  {
    let cs = null as Cursor|null
    let ce = null as Cursor|null
    let left = null as Char|null
    let right = null as Char|null
    {
      for (let i = 0; i < parts.length; i++) {
        if (parts[i].cursor==='start') cs = parts[i]
        else if (parts[i].cursor==='end') ce = parts[i]
        else if (parts[i].type==='empty' || parts[i].type==='data'){
          left = right
          right = parts[i]
          if (cs && !cs.left){
            cs.left = left!
            cs.right = right!
          }
          if (ce && !ce.left){
            ce.left = left!
            ce.right = right!
          }
        }
      }
    }
    
    [cs!,ce!].forEach(it=>{
      it.shift = it.pos - (it.stick==='left' ? it.left.pos : it.right.pos)
    })
    
    cursorS = cs!
    cursorE = ce!
  }
  
  //console.log('parts',parts)
  
  const dataParts = parts.filter(it=>!['trash','divider'].includes(it.type)) as Char[]
  
  //console.log('dataParts',dataParts)
  
  let formattedParts: Char[] = []
  {
    let dataI = dataParts.length-1
    let templateI = 1
    while(dataI>=0){
      const data = dataParts[dataI]
      if (data.type==='empty'){
        formattedParts.unshift(data)
      }
      else if(data.type==='data'){
        if (templateI===4) {
          formattedParts.unshift({pos: -1, char: ' ', type: 'divider'})
          templateI = 1
        }
        formattedParts.unshift(data)
        templateI++
      }
      dataI--
    }
    
    // updating data about parts position
    formattedParts.forEach((it,i)=>it.pos=i-1);
    
    // updating cursor position
    [cursorS,cursorE].forEach(c=>{
      const stick = c.stick==='left' ? c.left : c.right
      c.pos = fitRange(c.left.pos, stick.pos+c.shift, c.right.pos-1)
    })
  }
  
  //console.log('formattedParts',formattedParts)
  //console.log('cursors',[cursorS,cursorE])
  
  const formattedValue = formattedParts.slice(1,-1).map(it=>it.char).join('')
  const start = cursorS.pos+1
  const end = cursorE.pos+1
  
  /*console.log('format',{
    o, n, rawValueNum, parts, dataParts, formattedParts, cursors: [cursorS,cursorE],
    zFormattedValue: formattedValue, zStart: start, zEnd: end,
  })*/
  
  return {
    rawValue: rawValueStr, formattedValue: formattedValue,
    cursorStart: start, cursorEnd: end
  }
}


