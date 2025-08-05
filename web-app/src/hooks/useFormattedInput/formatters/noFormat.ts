import {Formatter} from "../Formatter";


export const noFormat: Formatter<string> = (
  old: { value: string, cursorStart: number, cursorEnd: number},
  now: { value: string, cursorStart: number, cursorEnd: number},
) => {
  return {
    rawValue: now.value, formattedValue: now.value,
    cursorStart: now.cursorStart, cursorEnd: now.cursorEnd
  }
}