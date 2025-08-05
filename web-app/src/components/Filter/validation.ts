import {FormValidation} from "src/utils/FormValidation";
import Values = FormValidation.Values;
import ErrorObj = FormValidation.ErrorObj;
import Validators = FormValidation.Validators;




export namespace FilterValidation {
  
  
  export interface FormValues extends Values {
    costFrom: string
    costTo: string
  }
  const numberValidator = (v: string) => {
    if (v==='') return
    const nv = +v
    if (!Number.isSafeInteger(nv))
      return ErrorObj.of('incorrect', 'Введено не целое число или оно слишком большое')
    if (nv<0) return ErrorObj.of('incorrect', 'Не должно быть меньше 0')
  }
  export const validators: Validators<FormValues> = {
    costFrom: [numberValidator],
    costTo: [
      numberValidator,
      (v,vs,es) => {
        const nv = +v
        if (es.costFrom===undefined) return 'later'
        if (es.costFrom.errors.length>0) return
        const nv0 = +vs.costFrom
        if (nv<=nv0) return ErrorObj.of('incorrect', 'Максимальная сумма должна быть больше минимальной')
      }
    ],
  }
  
  
}