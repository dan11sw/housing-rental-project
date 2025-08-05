import styled from "styled-components";
import React, {useImperativeHandle, useRef} from "react";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import classNames from "classnames";
import {Utils} from "src/utils/utils";
import empty = Utils.empty;
import {CommonStyled} from "src/styles/styled-common";
import abs = CommonStyled.abs;
import resetInput = CommonStyled.resetInput;
import row = CommonStyled.row;






export type InputProps = JSX.IntrinsicElements['input'] & {
  hasError?: boolean|empty
  startViews?: React.ReactNode
  endViews?: React.ReactNode
  children?: React.ReactNode
  childrenPosition?: 'start'|'end'|empty
}

const Input = React.forwardRef<HTMLInputElement, InputProps>((
  { ...props}, forwardedRef
) => {
  let {
    hasError,
    startViews, endViews, children, childrenPosition,
    className, style, ...restProps
  } = props
  hasError ||= undefined
  childrenPosition ??= 'end'
  
  
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(forwardedRef, ()=>inputRef.current!,[])
  
  
  return <Frame className={className} style={style}>
    
    { startViews }
    { childrenPosition==='start' && children }
    
    <Input_ {...restProps} data-error={hasError} ref={inputRef}
    />
    
    { childrenPosition==='end' && children }
    { endViews }
    
    <Border data-error={hasError}/>
    
  </Frame>
})
export default ReactMemoTyped(Input)



const Frame = styled.label.attrs<{
  className?: string|undefined
}>(p=>({
  className: classNames(p.className,'rrainuiFrame')
}))`
  ${row};
  align-items: center;
  width: 100%;
  height: 59px;
  position: relative;
`

const Input_ = styled.input.attrs(p=>({
  className: classNames(p.className,'rrainuiInput') as string|undefined,
  'data-error': p['data-error'] ? true : undefined
}))<{
  'data-error'?: boolean|undefined
}>`
  ${resetInput};
  
  flex: 1;
  height: 100%;
  
  background: #F8F8F8;

  padding-right: 16px;
  padding-left: 16px;
  //text-align: start;
  font: 500 18px/150% 'Futura PT';
  letter-spacing: 0.05em;
  color: black;
  &::placeholder {
    color: #8B8B8B;
  }
  
  &:hover {
    cursor: text;
  }
  &:active, &:focus-visible, &:focus{
  
  }
`

const Border = styled.div.attrs<{
  className?: string|undefined
}>(p=>({
  className: classNames(p.className,'rrainuiBorder')
}))`
  ${abs};
  pointer-events: none;
  border: 1px solid #8B8B8B;
  border-radius: 8px;
  
  input:hover ~ & {
    border: 1px solid #8B8B8B;
  }

  input:active ~ & {
    border: 2px solid #8B8B8B;
  }
  input:focus-visible ~ & {
    border: 2px solid #8B8B8B;
  }
  input:focus ~ & {
    border: 2px solid #8B8B8B;
  }
  
  input[data-error] ~ &{
    //border: 2px solid red;
    border: 2px solid #ff8787;
  }
`