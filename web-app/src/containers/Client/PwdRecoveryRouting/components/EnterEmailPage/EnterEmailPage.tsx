import Input from "src/components/UI-rrain/Inputs/Input/Input";
import React, {useState} from "react";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {EnterEmailPageValidation} from "./validation";
import {useSearchParams} from "react-router-dom";
import { Components } from "./components";
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import Arrow5FwdIc = SimpleSvgIcons.Arrow5FwdIc;
import Spinner8LinesIc = SimpleSvgIcons.Spinner8LinesIc;
import {FieldValues, SubmitHandler, useForm} from "react-hook-form";
import emailValidation = EnterEmailPageValidation.emailValidation;
import notRobotValidation = EnterEmailPageValidation.notRobotValidation;
import {FormErrorStaticText} from "src/components/FormErrorView/FormErrorStaticText";
import ReCAPTCHA from "react-google-recaptcha";
import {RootRoutes} from 'src/constants/addresses/routes/main.route';



export type EnterEmailPageFormValues = {
  email: string
  notRobot: boolean
}


const EnterEmailPage = () => {
  
  const [searchParams] = useSearchParams()
  const backPath = searchParams.get(
    RootRoutes.pwdRecovery.enterEmail.params.backPath
  ) ?? undefined
  
  
  // состояние запроса валидности email
  const [emailState, setEmailState] = useState({
    isLoading: false,
    success: false,
    succeededEmail: undefined as string|undefined
  })
  
  
  const {
    watch,
    register,
    control,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { isValid, errors }
  } = useForm<EnterEmailPageFormValues>({
    mode: 'onChange',
    defaultValues: { email: '', notRobot: false },
    delayError: 3000,
  })
  const email = watch('email')
  register('notRobot', notRobotValidation)
  
  
  
  
  const onSubmit: SubmitHandler<EnterEmailPageFormValues> = async fv => {
    console.log('onSubmit',fv)
    await onRequest({ email: fv.email })
  }
  const onRequest = async (data: { email: string }) => {
    if (!emailState.isLoading){
      setEmailState({ isLoading: true, success: false, succeededEmail: undefined })
      try {
        // todo подключить mock api к редаксу
        /*const result = await PwdRecoveryApiMap.requestPwdChange(
          { email: data.email, backPath }
        )*/
        /*let values: FormValues = {
          email: email,
          notRobot: isNotRobot,
          form: undefined,
        }*/
  
        /*if (!result.success) {
          values.form = result.error.code
          const newErrors = validate(values, validators, errors)
          setErrors(newErrors)
          return
        }*/
  
        clearErrors()
        setEmailState({ isLoading: false, success: true, succeededEmail: email })
      } finally {
        setEmailState(it=>({ ...it, isLoading: false }))
      }
    }
    
  }
  
  
  
  return <Components.Page>
    <Components.PageElement>
      <form style={{ display: 'contents' }} onSubmit={handleSubmit(onSubmit)}>
        <Components.Content>
          <Components.Title>Восстановление пароля</Components.Title>
          <Components.Subcontent>
  
            
            <FormErrorStaticText.StaticTextErrorBox>
              <Input
                {...register('email',emailValidation)}
                placeholder='Введите адрес почты'
                hasError={!!errors.email}
              />
              <FormErrorStaticText.ErrorMsg>
                {errors.email?.message as string}
              </FormErrorStaticText.ErrorMsg>
            </FormErrorStaticText.StaticTextErrorBox>
            
  
            <FormErrorStaticText.StaticTextErrorBox>
              <ReCAPTCHA
                sitekey="6LfLNUEiAAAAAPHCy0REuWc3908HFrJwocmmb0Fs"
                onChange={(key: string|null)=>{
                  setValue('notRobot', !!key, { shouldValidate: true })
                }}
              />
              <FormErrorStaticText.ErrorMsg>
                {errors.notRobot?.message as string}
              </FormErrorStaticText.ErrorMsg>
            </FormErrorStaticText.StaticTextErrorBox>
            
            
            <Components.Button
              disabled={
                //!isValid ||
                emailState.isLoading ||
                emailState.success && email===emailState.succeededEmail
              }
            >
              { !emailState.isLoading && 'Далее' }
              { emailState.isLoading && <Spinner8LinesIc size={20}/> }
            </Components.Button>
  
            
            { emailState.success && <Components.RedirectMessage>
              Проверьте почту <span className="emailSpan">{emailState.succeededEmail}</span> и спам и перейдите
                по ссылке в письме чтобы задать новый пароль <Arrow5FwdIc mainColor='black' size='0.8em' />
            </Components.RedirectMessage> }
            
            
          </Components.Subcontent>
        </Components.Content>
      </form>
    </Components.PageElement>
  </Components.Page>
}
export default ReactMemoTyped(EnterEmailPage)





