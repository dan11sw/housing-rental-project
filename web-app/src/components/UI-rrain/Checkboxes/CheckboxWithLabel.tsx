import styled from "styled-components";
import React, {useImperativeHandle, useRef} from "react";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import classNames from "classnames";
import {Utils} from "src/utils/utils";
import empty = Utils.empty;
import Checkbox from "./Checkbox";
import {CommonStyled} from "src/styles/styled-common";
import row = CommonStyled.row;


export type CheckboxWithLabelProps = JSX.IntrinsicElements['input'] & {
  hasError?: boolean|empty
  children?: React.ReactNode
}

const CheckboxWithLabel = React.forwardRef<HTMLInputElement, CheckboxWithLabelProps>(
(props, forwardedRef) => {
  let {
    children, className, style, ...restProps
  } = props
  let { hasError } = props
  hasError ||= undefined
  
  
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(forwardedRef, ()=>inputRef.current!)
  
  
  return <Frame className={className} style={style} data-error={hasError}>
    
    <Checkbox {...restProps} ref={inputRef}/>
  
    <ChildrenContainer>
      { children }
    </ChildrenContainer>
  
  </Frame>
})
export default ReactMemoTyped(CheckboxWithLabel)



const Frame = styled.label.attrs<{
  className?: string|undefined
  'data-error'?: true|undefined
}>(p=>({
  className: classNames(p.className,'rrainuiFrame')
}))`
  ${row};
  align-items: end;
  width: fit-content;
  height: 24px;
  gap: 16px;
  cursor: pointer;
  
  font: 500 18px/150% 'Futura PT';
  color: black;
`

const ChildrenContainer = styled.div`
  display: contents;
  .rrainuiFrame[data-error] > & {
    color: #ff8787;
  }
`