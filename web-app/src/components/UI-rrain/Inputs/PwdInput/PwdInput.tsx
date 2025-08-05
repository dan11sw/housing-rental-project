import Input, {InputProps} from "../Input/Input";
import styled from "styled-components";
import {useRef, useState} from "react";
import React from "react";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {CommonStyled} from "src/styles/styled-common";
import resetButton = CommonStyled.resetButton;
import center = CommonStyled.center;
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import EyeCrossedOutIc = SimpleSvgIcons.EyeCrossedOutIc;
import EyeIc = SimpleSvgIcons.EyeIc;
import Ripple, {RippleRef} from "../../Ripple/Ripple";
import centerAll = CommonStyled.centerAll;


const PwdInput = React.forwardRef<HTMLInputElement, Omit<InputProps,'type'|'children'>>((
  { ...props}, forwardedRef
) => {
  const { ...restProps } = props
  
  const [pwdHidden, setPwdHidden] = useState(true)
  
  const rippleRef = useRef<RippleRef>(null)
  
  return <Input {...restProps} ref={forwardedRef} type={pwdHidden ? 'password' : 'text'}>
    <EyeWrap tabIndex={0}
      onClick={()=>setPwdHidden(!pwdHidden)}
      onPointerDown={ev=>{
        ev.preventDefault() // prevents focus
        rippleRef.current?.showRipple()
        ev.currentTarget.setPointerCapture(ev.pointerId) // prevents pointer lost when outside a view
      }}
      onPointerUp={()=>rippleRef.current?.hideRipple()}
      onPointerCancel={()=>rippleRef.current?.hideRipple()}
    >
  
      <RippleFrame1>
        <RippleFrame2>
          <Ripple ref={rippleRef} mode='center' rippleColor='#0008' rippleAnimationDurationPer200px={3000}/>
        </RippleFrame2>
      </RippleFrame1>
      
      { pwdHidden
        ? <EyeCrossedOutIc mainColor='black' size={24}/>
        : <EyeIc mainColor='black' size={24}/>
      }
      
    </EyeWrap>
  </Input>
})
export default ReactMemoTyped(PwdInput)



let EyeWrap = styled.button.attrs({ type: 'button' })`
  ${resetButton};
  ${centerAll};
  height: 100%;
  padding: 0 16px 0 0;
  cursor: pointer;
`


const RippleFrame1 = styled.div`
  ${center};
  width: 24px;
  height: 24px;
  border-radius: 50%;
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