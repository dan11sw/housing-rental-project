



export type Formatter<Raw> = (
  old: { value: string, cursorStart: number, cursorEnd: number},
  now: { value: string, cursorStart: number, cursorEnd: number},
) => { rawValue: Raw, formattedValue: string, cursorStart: number, cursorEnd: number }

