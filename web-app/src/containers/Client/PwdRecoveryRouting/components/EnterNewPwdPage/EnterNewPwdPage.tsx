import WidgetWithTitle from "src/components/UI-rrain/WidgetWithTitle/WidgetWithTitle";
import WidgetTitle from "src/components/UI-rrain/WidgetWithTitle/WidgetTitle";
import React, {useEffect, useState} from "react";
import PwdInput from "src/components/UI-rrain/Inputs/PwdInput/PwdInput";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {Link, Navigate, useSearchParams} from "react-router-dom";
import {EnterNewPwdPageValidation} from "./validation";
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import Arrow5FwdIc = SimpleSvgIcons.Arrow5FwdIc;
import Spinner8LinesIc = SimpleSvgIcons.Spinner8LinesIc;
import MainRoute from "src/constants/addresses/routes/main.route";
import {Components} from "./components";
import {SubmitHandler, useForm} from 'react-hook-form';
import notRobotValidation = EnterNewPwdPageValidation.notRobotValidation;
import {FormErrorStaticText} from "src/components/FormErrorView/FormErrorStaticText";
import ReCAPTCHA from "react-google-recaptcha";
import pwdRepeatValidation = EnterNewPwdPageValidation.pwdRepeatValidation;
import pwdValidation = EnterNewPwdPageValidation.pwdValidation;
import {RootRoutes} from 'src/constants/addresses/routes/main.route';





export type EnterNewPwdPageFormValues = {
  pwd: string
  pwdRepeat: string
  notRobot: boolean
}


const EnterNewPwdPage = () => {
  
  const [searchParams] = useSearchParams()
  const backPath = searchParams.get(
    RootRoutes.pwdRecovery.enterNewPwd.params.backPath
  ) || MainRoute.home_page
  const resetPwdToken = searchParams.get(
    RootRoutes.pwdRecovery.enterNewPwd.params.resetPwdToken
  ) || undefined
  
  
  
  // состояние запроса валидности токена сброса пароля
  const [tokenCheckState, setTokenCheckState] = useState({
    isLoading: false, // запрос проверки токена был отправлен и ожижается ответ
    success: false, // получен ответ на запрос проверки токена
    isValid: false, // результат валидности токена из ответа на запрос
  })
  
  useEffect(()=>{
    setTokenCheckState({ isLoading: false, success: false, isValid: false })
  },[resetPwdToken])
  
  
  
  // состояние запроса установки нового пароля
  const [pwdAcceptState, setPwdAcceptState] = useState({
    isLoading: false, // запрос принятия нового пароля был отправлен и ожидается ответ
    success: false, // получен ответ на запрос
    isAccepted: false, // результат ответа на запрос - принят пароль или нет
  })
  
  
  
  
  
  const {
    watch,
    register,
    control,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { isValid, errors }
  } = useForm<EnterNewPwdPageFormValues>({
    mode: 'onChange',
    defaultValues: { pwd: '', pwdRepeat: '', notRobot: false },
    delayError: 3000,
  })
  register('notRobot', notRobotValidation)
  
  
  
  
  
  
  useEffect(()=>{
    const abortion = { aborted: false }
    onPwdResetTokenCheckRequest(abortion).then()
    return ()=>{ abortion.aborted=true }
  },[resetPwdToken])
  
  
  
  const onPwdResetTokenCheckRequest = async (abortion?: { aborted: boolean }) => {
    if (!resetPwdToken) {
      setTokenCheckState({ isLoading: false, success: true, isValid: false })
      return
    }
    if (!tokenCheckState.isLoading){
      setTokenCheckState({ isLoading: true, success: false, isValid: false })
      try {
        /*const result = await PwdRecoveryApiMap.requestPwdResetTokenCheck({ resetPwdToken })
        if (abortion && abortion.aborted) return
  
        if (!result.success && result.error.code==='incorrect-token'){
          setTokenCheckState({ isLoading: false, success: true, isValid: false })
          return
        }
        if (!result.success) {
          setTokenCheckState({ isLoading: false, success: false, isValid: false })
          return
        }*/
        
        clearErrors()
        setTokenCheckState({ isLoading: false, success: true, isValid: true })
      } finally {
        setTokenCheckState(it=>({ ...it, isLoading: false }))
      }
    }
  }
  
  
  
  const onSubmit: SubmitHandler<EnterNewPwdPageFormValues> = async fv => {
    await onPwdAcceptRequest({ pwd: fv.pwd })
  }
  const onPwdAcceptRequest = async (data: { pwd: string }) => {
    if (!pwdAcceptState.isLoading){
      setPwdAcceptState({ isLoading: true, success: false, isAccepted: false })
      try {
        //const result = await PwdRecoveryApiMap.requestPwdAccept({ newPwd: data.pwd })
        //if (abortion && abortion.state) return
        /*let values: FormValues = {
          newPwd,
          newPwdRepeated,
          notRobot,
          form: undefined
        }*/
        
        /*if (!result.success && result.error.code==='incorrect-token'){
          setTokenCheckState({ isLoading: false, success: true, isValid: false })
          setPwdAcceptState({ isLoading: false, success: false, isAccepted: false })
          return
        }
        if (!result.success) {
          setPwdAcceptState({ isLoading: false, success: false, isAccepted: false })
          values.form = result.error.code
          const newErrors = validate(values, validators, errors0)
          setErrors0(newErrors)
          console.log('setErrors onPwdAcceptRequest')
          return
        }*/
        
        clearErrors()
        setPwdAcceptState({ isLoading: false, success: true, isAccepted: true })
      } finally {
        setPwdAcceptState(it=>({ ...it, isLoading: false }))
      }
    }
  }
  
  
  
  
  if (pwdAcceptState.success) return <Navigate to={backPath} />
  
  return <Components.Page>
    <Components.PageElement>
        <Components.Content>
  
          { tokenCheckState.isLoading && <Components.PageMessage>
              <Spinner8LinesIc mainColor='black' size='1em' /> Проверка токена сброса пароля
          </Components.PageMessage> }
          
          {/*{ !isLoading
            && errors0?.errors.form.firstError()?.code==='unknown'
            && <Components.PageMessage>
              Неизвестная ошибка
          </Components.PageMessage> }*/}
          
          {/*{ !canChangePwd && !isLoading
            && errors0?.errors.form.firstError()?.code==='connection-error'
            && <Components.PageMessage>
              Ошибка соединения с сервером, перезагрузите страницу
          </Components.PageMessage> }*/}
          
          { tokenCheckState.success && !tokenCheckState.isValid &&
            <Link
              to={RootRoutes.pwdRecovery.enterEmail.fullPath({ backPath })}
            >
            <Components.RedirectMessage>
                Токен смены пароля недействителен.
                Попробуйте запросить смену пароля снова <Arrow5FwdIc mainColor='black' size='0.8em' />
            </Components.RedirectMessage>
          </Link> }
          
          { tokenCheckState.isValid && <>
            <form style={{ display: 'contents' }} onSubmit={handleSubmit(onSubmit)}>
              <Components.Title>Придумайте новый пароль</Components.Title>
              <Components.Subcontent>
                
  
                <FormErrorStaticText.StaticTextErrorBox>
                    <WidgetWithTitle>
                      <WidgetTitle>Придумайте пароль <em>*</em></WidgetTitle>
                      <PwdInput
                        {...register('pwd',pwdValidation)}
                          placeholder='Придумайте пароль'
                          hasError={!!errors.pwd}
                      />
                    </WidgetWithTitle>
                    <FormErrorStaticText.ErrorMsg>
                      {errors.pwd?.message as string}
                    </FormErrorStaticText.ErrorMsg>
                </FormErrorStaticText.StaticTextErrorBox>
    
                
                <FormErrorStaticText.StaticTextErrorBox>
                  <WidgetWithTitle>
                    <WidgetTitle>Повторите пароль <em>*</em></WidgetTitle>
                    <PwdInput
                      {...register('pwdRepeat',pwdRepeatValidation)}
                        placeholder='Повторите пароль'
                        hasError={!!errors.pwdRepeat}
                    />
                    </WidgetWithTitle>
                  <FormErrorStaticText.ErrorMsg>
                    {errors.pwdRepeat?.message as string}
                  </FormErrorStaticText.ErrorMsg>
                </FormErrorStaticText.StaticTextErrorBox>
                
                
                {/*
                  todo если капча не загрузилась...
                */}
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
                    !tokenCheckState.isValid ||
                    pwdAcceptState.isLoading ||
                    pwdAcceptState.success
                  }
                >
                  { !pwdAcceptState.isLoading && 'Сменить пароль' }
                  { pwdAcceptState.isLoading && <Spinner8LinesIc size={20}/> }
                </Components.Button>
                
      
              </Components.Subcontent>
            </form>
          </> }
        </Components.Content>
    </Components.PageElement>
  </Components.Page>
}
export default ReactMemoTyped(EnterNewPwdPage)

