import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import React, {useEffect, useImperativeHandle, useRef} from "react";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import classNames from "classnames";
import {Utils} from "src/utils/utils";
import empty = Utils.empty;
import center = CommonStyled.center;
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import CheckmarkIc = SimpleSvgIcons.CheckmarkIc;
import Ripple, {RippleRef} from "../Ripple/Ripple";
import resetPseudoElement = CommonStyled.resetPseudoElement;
import abs = CommonStyled.abs;


export type CheckboxProps = JSX.IntrinsicElements['input'] & {
  hasError?: boolean|empty
  checkedView?: React.ReactNode
  uncheckedView?: React.ReactNode
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>((
  props, forwardedRef
) => {
  let {
    hasError, children, className, style, checkedView, uncheckedView, ...restProps
  } = props
  //let { checked } = props
  hasError ||= undefined
  checkedView ??= <CheckmarkBox data-error={hasError}>
    <CheckmarkIc mainColor={!hasError ? 'black' : '#ff8787'} />
  </CheckmarkBox>
  uncheckedView ??= <CheckmarkBox data-error={hasError}/>
  
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(forwardedRef, ()=>inputRef.current!)
  
  
  const rippleRef = useRef<RippleRef>(null)
  
  
  return <Frame className={className} style={style}
    onPointerDown={ev=>{
      rippleRef.current?.showRipple()
      ev.currentTarget.setPointerCapture(ev.pointerId)
    }}
    onPointerUp={()=>rippleRef.current?.hideRipple()}
    onPointerCancel={()=>rippleRef.current?.hideRipple()}
  >
    
    <Input {...restProps} ref={inputRef} type='checkbox' data-error={hasError} />
    
    <RippleFrame1>
      <RippleFrame2>
        <Ripple ref={rippleRef} mode='center' rippleColor='#0008' rippleAnimationDurationPer200px={3000}/>
      </RippleFrame2>
    </RippleFrame1>
  
    <CheckedContainer>{checkedView}</CheckedContainer>
    <UncheckedContainer>{uncheckedView}</UncheckedContainer>
    
  </Frame>
})
export default ReactMemoTyped(Checkbox)



const Frame = styled.label.attrs(p=>({
  className: classNames(p.className,'rrainuiFrame') as string|undefined
}))`
  ${center};
  align-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  position: relative;
  cursor: pointer;
`


const RippleFrame1 = styled.div`
  ${abs};
  ${center};
  border-radius: inherit;
`
const RippleFrame2 = styled.div`
  width: 190%;
  height: 190%;
  border-radius: inherit;
  position: relative;
  &:hover {
    background: #00000005;
  }
`


const Input = styled.input.attrs(p=>({
  className: classNames(p.className,'rrainuiInput') as string|undefined,
  'data-error': p['data-error'] ? true : undefined
}))<{
  'data-error'?: boolean|undefined
}>`
  position: absolute;
  opacity: 0;
  pointer-events: none;
  width: 0; height: 0;
`


const CheckedContainer = styled.div`
  display: none;
  input:checked ~ & { display: contents }
`
const UncheckedContainer = styled.div`
  display: none;
  input:not(:checked) ~ & { display: contents }
`


const CheckmarkBox = styled.div`
  border: 1px solid black;
  height: 100%;
  aspect-ratio: 1;
  ${center};
  padding: 4px;

  input:where(:active,:focus-visible,:focus) ~ * & {
    border-width: 2px;
    padding: 3px;
  }
  input[data-error] ~ * & {
    //border: 2px solid red;
    border-color: #ff8787;
  }
`