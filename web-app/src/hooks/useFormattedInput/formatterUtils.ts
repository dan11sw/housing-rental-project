


export namespace FormatterUtils{
  
  export const zeroCode = '0'.codePointAt(0)!
  export const nineCode = '9'.codePointAt(0)!
  
  export const isDigit = (char: string) => {
    const code = char.codePointAt(0)
    if (code===undefined) return false
    return code>=zeroCode && code<=nineCode
  }
  
  export function char(str: string, i: number){
    if (i<0 || i>=str.length) return null
    return str[i]
  }
}


