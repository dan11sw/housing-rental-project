import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import React, {useImperativeHandle, useRef, useState} from "react";
import classNames from "classnames";
import Ripple, { RippleProps, RippleRef } from 'src/components/UI-rrain/Ripple/Ripple';
import resetButton = CommonStyled.resetButton;
import center = CommonStyled.center;
import abs = CommonStyled.abs;


export type ButtonLightCherryProps = JSX.IntrinsicElements['button'] & {
  rippleMode?: RippleProps['mode']
  rippleAnimationDurationPer200px?: RippleProps['rippleAnimationDurationPer200px']
}

const ButtonLightCherry = React.forwardRef<HTMLButtonElement, ButtonLightCherryProps>((
  props, forwardedRef
) => {
  let { children, rippleMode, rippleAnimationDurationPer200px, ...restProps } = props
  rippleMode ??= 'cursor'
  
  const buttonRef = useRef<HTMLButtonElement>(null)
  useImperativeHandle(forwardedRef, ()=>buttonRef.current!,[])
  
  const rippleRef = useRef<RippleRef>(null)
  
  
  return <ButtonLightCherry_ { ...restProps } ref={buttonRef}
    onPointerDown={ev=>{
      rippleRef.current?.showRipple(ev)
      if(restProps.onPointerDown) restProps.onPointerDown(ev)
    }}
    onPointerUp={ev=>{
      rippleRef.current?.hideRipple()
      if(restProps.onPointerUp) restProps.onPointerUp(ev)
    }}
     onPointerCancel={ev=>{
       rippleRef.current?.hideRipple()
       if(restProps.onPointerCancel) restProps.onPointerCancel(ev)
     }}
  >
    <Border>
      <Ripple
        ref={rippleRef}
        mode={rippleMode}
        rippleAnimationDurationPer200px={rippleAnimationDurationPer200px}
      />
    </Border>
    { children }
  </ButtonLightCherry_>
})
export default ReactMemoTyped(ButtonLightCherry)





// Button Light Cherry
const ButtonLightCherry_ = styled.button.attrs<
  JSX.IntrinsicElements['button'] & {
    'data-error'?: boolean|undefined
}>(p=>({
  className: classNames(p.className,'rrainuiBorder'),
  'data-error': p['data-error'] ? true : undefined,
  type: p.type ||= 'button',
}))`
  ${resetButton};
  width: 100%;
  height: 59px;
  position: relative;

  background: #BB2649;
  //background: linear-gradient(45deg, #BB2649, #BB2649);
  border-radius: 8px;
  
  padding: 8px 4px;
  ${center};
  
  font: 500 18px/150% 'Futura PT';
  color: #F8F8F8;
  letter-spacing: 0.05em;

  transition: background linear 300ms;
  
  --ripple-color: white;

  &:focus {
    //border: 2px solid black;
  }
  &:active, &:focus-visible, &:hover {
    background: #d93b5f;
    //background: linear-gradient(45deg, #d93b5f, #911d38);
    cursor: pointer;
  }
  
  &:disabled {
    background: #DCDCDC;
    //background: linear-gradient(45deg, #DCDCDC, #DCDCDC);
    color: black;
    cursor: auto;
  }
`



const Border = styled.div.attrs(p=>({
  className: classNames(p.className,'rrainuiBorder') as string|undefined,
  'data-error': p['data-error'] ? true : undefined
}))<{ 'data-error'?: boolean|undefined }>`
  ${abs};
  pointer-events: none;
  border-radius: inherit;
  
  ${ButtonLightCherry_}[data-error] & {
    border: 2px solid red;
  }
`