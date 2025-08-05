import {RegisterOptions} from "react-hook-form/dist/types/validator";
import {EnterEmailPageFormValues} from './EnterEmailPage';


export namespace EnterEmailPageValidation {
  
  const requiredMsg = 'Обязательно для заполнения'
  
  
  export const emailValidation: RegisterOptions<EnterEmailPageFormValues,'email'> = {
    required: requiredMsg,
    validate: value => {
      if (!value.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)) {
        return 'Некорректный email адрес'
      }
      return true
    },
  }
  
  
  export const notRobotValidation: RegisterOptions<EnterEmailPageFormValues,'notRobot'> = {
    required: requiredMsg,
    validate: value => {
      if (!value) {
        return 'Подтвердите, что вы не робот'
      }
      return true
    }
  }
  
  
}