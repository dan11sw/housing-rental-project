import React, { useLayoutEffect, useMemo, useState } from "react";
import { Formatter } from "./Formatter";








interface useFormattedInputProps<Raw> {
  inputRef: React.MutableRefObject<HTMLInputElement|null>
  initialValue?: string
  format: Formatter<Raw>
  initialCursorStart?: number
  initialCursorEnd?: number
}



// Raw - type of raw value, which you can use directly in code
function useFormattedInput<Raw = string>({
    inputRef,
    initialValue = '',
    format,
    initialCursorStart = initialValue.length,
    initialCursorEnd = initialValue.length,
  }: useFormattedInputProps<Raw>
) {
  
  const initialFormatted = useMemo(()=>format(
    { value: '', cursorStart: 0, cursorEnd: 0 },
    { value: initialValue, cursorStart: initialCursorStart, cursorEnd: initialCursorEnd },
  ),[initialValue, format, initialCursorStart, initialCursorEnd])
  
  
  const [oldValue, setOldValue] = useState(initialFormatted.formattedValue)
  const [oldCursorStart, setOldCursorStart] = useState(initialFormatted.cursorStart)
  const [oldCursorEnd, setOldCursorEnd] = useState(initialFormatted.cursorEnd)
  
  // raw value is code-usable value (eg 1000 (number type) for '1 000' formatted value)
  const [rawValue, setRawValue] = useState(initialFormatted.rawValue)
  const [value, setValue] = useState(initialFormatted.formattedValue)
  const [cursorStart, setCursorStart] = useState(initialFormatted.cursorStart)
  const [cursorEnd, setCursorEnd] = useState(initialFormatted.cursorEnd)
  
  // flag that notifies that value has been changed
  // initial true to select initial value from function arguments
  const [valueChanged, setValueChanged] = useState(true)
  
  
  // makes cursor NOT moving to the end after setting formatted value
  useLayoutEffect(()=>{
    const input = inputRef.current
    if (input && valueChanged){
      input.setSelectionRange(cursorStart, cursorEnd)
      setOldCursorStart(cursorStart)
      setOldCursorEnd(cursorEnd)
      setValueChanged(false)
    }
  },[valueChanged])
  
  
  // takes current value & cursor right after change and formatting them
  const onChange: React.ChangeEventHandler<HTMLInputElement> = ev => {
    //console.log('onChange',{ v: input.value, s: input.selectionStart, e: input.selectionEnd})
    const input = ev.currentTarget!
    const formatted = format(
      {
        value: oldValue,
        cursorStart: oldCursorStart,
        cursorEnd: oldCursorEnd,
      },
      {
        value: input.value,
        cursorStart: input.selectionStart ?? input.value.length,
        cursorEnd: input.selectionEnd ?? input.value.length,
      }
    )
    setOldValue(formatted.formattedValue)
    setValue(formatted.formattedValue)
    setRawValue(formatted.rawValue)
    setCursorStart(formatted.cursorStart)
    setCursorEnd(formatted.cursorEnd)
    setValueChanged(true)
  }
  
  
  // monitors value & cursor BEFORE them changes
  const onSelect: React.ReactEventHandler<HTMLInputElement> = ev => {
    //console.log('onSelect',{ v: input.value, s: input.selectionStart, e: input.selectionEnd})
    const input = ev.currentTarget!
    setOldCursorStart(input.selectionStart ?? input.value.length)
    setOldCursorEnd(input.selectionEnd ?? input.value.length)
  }
  
  
  return { value, rawValue, onChange, onSelect }
}



export {
  type useFormattedInputProps,
  useFormattedInput,
  useFormattedInput as default,
  type Formatter,
}