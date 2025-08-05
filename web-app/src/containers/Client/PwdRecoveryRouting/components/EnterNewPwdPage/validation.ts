import {RegisterOptions} from "react-hook-form/dist/types/validator";
import {EnterNewPwdPageFormValues} from './EnterNewPwdPage';


export namespace EnterNewPwdPageValidation {
  
  const requiredMsg = 'Обязательно для заполнения'
  
  
  export const pwdValidation: RegisterOptions<EnterNewPwdPageFormValues,'pwd'> = {
    required: requiredMsg,
    minLength: { value: 6, message: 'Пароль должен быть не короче 6 символов' }
  }
  
  
  export const pwdRepeatValidation: RegisterOptions<EnterNewPwdPageFormValues,'pwdRepeat'> = {
    required: requiredMsg,
    validate: {
      // @ts-ignore
      matchToPwd: (value, values) => values.pwd!==value ? 'Пароли должны совпадать' : true,
      minLen6: value => value.length<6 ? 'Пароль должен быть не короче 6 символов' : true,
    }
  }
  
  
  export const notRobotValidation: RegisterOptions<EnterNewPwdPageFormValues,'notRobot'> = {
    required: requiredMsg,
    validate: value => {
      if (!value) {
        return 'Подтвердите, что вы не робот'
      }
      return true
    }
  }
  
  
  
  
}