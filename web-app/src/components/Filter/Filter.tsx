import React, {useRef, useState} from "react";
import cssm from './Filter.module.scss'
import {Autocomplete, IconButton, InputAdornment, Select, TextField} from "@mui/material";
import {toast} from "react-toastify";
import styled, { css } from "styled-components";
import ButtonLightCherry from "../UI-rrain/Buttons/ButtonLightCherry/ButtonLightCherry";
import ButtonWhite from "../UI-rrain/Buttons/ButtonWhite";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import WidgetWithTitle from "../UI-rrain/WidgetWithTitle/WidgetWithTitle";
import WidgetTitle from "../UI-rrain/WidgetWithTitle/WidgetTitle";
import {mockData} from "./mock-data";
import Input from "../UI-rrain/Inputs/Input/Input";
import useFormattedInput from "src/hooks/useFormattedInput/useFormattedInput";
import {nonNegativeIntegerFormat} from "src/hooks/useFormattedInput/formatters/nonNegativeIntegerFormat";
import {Utils} from "src/utils/utils";
import wait = Utils.wait;
import {FormValidation} from "src/utils/FormValidation";
import FormErrors = FormValidation.FormErrors;
import hideHighlight = FormValidation.hideHighlight;
import validate = FormValidation.validate;
import {FilterValidation} from "./validation";
import FormValues = FilterValidation.FormValues;
import validators = FilterValidation.validators;
import {SimpleSvgIcons} from "../icons/SimpleSvgIcons";
import SearchIc = SimpleSvgIcons.SearchIc;
import Arrow1DownIc = SimpleSvgIcons.Arrow1DownIc;
import {Components} from "./components";
import FilterTileSelect = Components.FilterTileSelect;
import {UseTileSelect} from "../TileSelect/useTileSelect";
import useTileSelect = UseTileSelect.useTileSelect;



const Filter = () => {
  
  const [errors, setErrors] = useState<FormErrors<FormValues>|undefined>(undefined)
  const [loading, setLoading] = useState(false)
  
  
  const { getSelectedIds, ...roomTileSelectProps } = useTileSelect(mockData.allRooms)
  
  
  /*const [sort, setSort] = useState("")
  const onSort = (ev) => {
    setSort(ev.target.value)
  }*/
  
  
  const costFromInputRef = useRef<HTMLInputElement>(null)
  const {
    rawValue: costFromRawValue,
    value: costFrom,
    onChange: onChangeCostFrom_,
    onSelect: onSelectCostFrom
  } = useFormattedInput({
    inputRef: costFromInputRef,
    initialValue: '2000000',
    format: nonNegativeIntegerFormat,
  })
  const onChangeCostFrom = (ev) => {
    setErrors(hideHighlight(errors,'costFrom'))
    onChangeCostFrom_(ev)
  }
  
  
  const costToInputRef = useRef<HTMLInputElement>(null)
  const {
    rawValue: costToRawValue,
    value: costTo,
    onChange: onChangeCostTo_,
    onSelect: onSelectCostTo
  } = useFormattedInput({
    inputRef: costToInputRef,
    initialValue: '100000000',
    format: nonNegativeIntegerFormat,
  })
  const onChangeCostTo = (ev) => {
    setErrors(hideHighlight(errors,'costTo'))
    onChangeCostTo_(ev)
  }
  
  
  const [title, setTitle] = useState('')
  const onTitle = (ev) => {
    setTitle(ev.target.value)
  }
  
  
  
  const onBuy = () => {
    toast.info('Купить')
  }
  const onFromBuilder = () => {
    toast.info('От застройщика')
  }
  const onMoreFilters = () => {
    toast.info('Ещё фильтры')
  }
  /*const onFind = () => {
    toast.info('Найти')
  }*/
  
  
  
  const startSearch = async () => {
    if (loading) return; setLoading(true);
    try {
      const values: FormValues = {
        costFrom: costFromRawValue, costTo: costToRawValue
      }
      const newErrors = await validate(values, validators, errors)
      setErrors(newErrors)
      if (newErrors.hasError()) return
      
      /*
        use selectedRooms, costFrom, costTo, title
       */
      const r = await wait(1500,'Успешно получили ответ от апи')
      
      // действия в случае ошибки от апи
      /*if (r.type==='error'){
        const errors = validation.initialErrors()
        errors.common.push(r.error)
        setErrors(errors)
        return
      }*/
      
      // действия если всё хорошо, берём данные из результата
      
    } finally { setLoading(false) }
  }
  
  
  const onSubmit: React.FormEventHandler = ev => {
    ev.preventDefault()
    startSearch()
  
    //console.log('before request')
    //UserApi.getAllRoles().then(r=>console.log(r))
  }
  
  return <form className={cssm.mapFilters} onSubmit={onSubmit}>
    
    <ButtonWhite style={{ width: 170, height: 44, padding: 0 }} onClick={onBuy}>
      Купить
    </ButtonWhite>
    
    <ButtonWhite style={{ width: 170, height: 44, padding: 0 }} onClick={onFromBuilder}>
      От застройщика
    </ButtonWhite>
  
  
    <WidgetWithTitle style={{ width: 'fit-content' }}>
      <WidgetTitle>Количество комнат</WidgetTitle>
      <FilterTileSelect {...roomTileSelectProps} />
    </WidgetWithTitle>
  
    <WidgetWithTitle as='div' style={{ width: 'fit-content' }}>
      <WidgetTitle>Стоимость</WidgetTitle>
      <div className={cssm.row}>
        <SmallInputLeftBorder
          type='text' inputMode='numeric'
          ref={costFromInputRef} value={costFrom}
          onChange={onChangeCostFrom} onSelect={onSelectCostFrom}
          hasError={errors?.errors.costFrom.showHighlight()}
          startViews={<InputTextStart>от</InputTextStart>}
          endViews={<InputTextEnd>₽</InputTextEnd>}
        />
        <SmallInputRightBorder
          type='text' inputMode='numeric'
          ref={costToInputRef} value={costTo}
          onChange={onChangeCostTo} onSelect={onSelectCostTo}
          hasError={errors?.errors.costTo.showHighlight()}
          startViews={<InputTextStart>до</InputTextStart>}
          endViews={<InputTextEnd>₽</InputTextEnd>}
        />
      </div>
    </WidgetWithTitle>
    
    <Autocomplete
      value={title}
      onChange={onTitle}
      freeSolo
      disableClearable
      options={mockData.searchVariants.map(it=>it.value)}
      renderInput={(params)=><SearchInput1
        {...params}
        // @ts-ignore
        InputProps={{
          ...params.InputProps,
          type: 'search',
        }}
      />}
    />
  
    <ButtonWhite style={{ width: 171, height: 44, padding: 0 }} onClick={onMoreFilters}>
      Ещё фильтры
    </ButtonWhite>
  
    <FindButton type='submit'>Найти</FindButton>
    
  </form>
}
export default ReactMemoTyped(Filter)



const SmallInput = styled(Input)`
  &.rrainuiFrame {
    width: 200px;
    height: 44px;
  }
  .rrainuiInput {
    padding-right: 4px;
    padding-left: 4px;
  }
`
const SmallInputLeftBorder = styled(SmallInput)`
  .rrainuiBorder {
    border-radius: 8px 0px 0px 8px;
  }
`
const SmallInputRightBorder = styled(SmallInput)`
  &.rrainuiFrame {
    margin-left: -1px;
  }
  .rrainuiBorder {
    border-radius: 0px 8px 8px 0px;
  }
`
const InputTextStart = styled.div`
  padding-left: 10px;
  font: 500 18px/150% 'Futura PT';
  letter-spacing: 0.05em;
  color: #8B8B8B;
`
const InputTextEnd = styled(InputTextStart)`
  padding-left: 0;
  padding-right: 10px;
`


let SearchInput1 = styled(TextField).attrs(p=>({
  variant: "outlined",
  type: 'text',
  placeholder: "Введите название ЖК или адрес",
  InputProps: {
    ...p.InputProps,
    startAdornment: <InputAdornment position="start">
      <IconButton onClick={()=>console.log('search clicked!')}>
        <SearchIc mainColor='black' size={24}/>
      </IconButton>
    </InputAdornment>
  },
}))`
  fieldset { // рамка
    border: 1px solid #424041;
    border-radius: 8px;
  }
  .MuiInputBase-root.MuiOutlinedInput-root { // input container
    width: 493px; height: 44px;
    padding: 0;
  }
  .MuiInputBase-input.MuiOutlinedInput-input.MuiAutocomplete-input  { // input
    //padding-left: 32px;
    margin-left: -8px;
    font: 500 18px/150% 'Futura PT';
    color: black;
    letter-spacing: 0.05em;
    &input::placeholder {
      color: #8B8B8B;
    }
  }
  .MuiInputAdornment-root {
    width: fit-content; height: fit-content;
    .MuiButtonBase-root {
      width: fit-content; height: fit-content;
      margin-left: 8px;
    }
  }
`
SearchInput1 = ReactMemoTyped(SearchInput1)


let ArrowDownIc1 = styled(Arrow1DownIc).attrs({
  mainColor: 'black', // icon color
})`
  height: 11px;
  &.MuiSelect-icon {
    top: 16px;
    right: 16px; // offset from right
  }
  &.MuiSelect-iconOpen { // icon state when menu is open
    transform: rotate(180deg);
  }
`
ArrowDownIc1 = ReactMemoTyped(ArrowDownIc1)

let Select1 = styled(Select).attrs({
  variant: 'outlined',
  IconComponent: ArrowDownIc1,
})`
  width: 160px; height: 44px;
  background: #F8F8F8;
  .MuiOutlinedInput-notchedOutline {
    border: 1px solid #424041;
    border-radius: 0;
  }
  .MuiSelect-select.MuiSelect-select.MuiSelect-select {
    display: grid;
    justify-items: end;
    padding-right: 56px;
    height: 27px;
    font: 500 18px/150% 'Futura PT';
    letter-spacing: 0.05em;
    color: black;
    [data-placeholder-text] {
      color: #8B8B8B;
    }
  }
`
Select1 = ReactMemoTyped(Select1)




const FindButton = styled(ButtonLightCherry)`
  padding: 0;
  width: 178px;
  height: 44px;
`




/*

let Button1 = styled(ButtonGreen2)`
  &.MuiButtonBase-root {
    width: 280px; height: 59px;
  }
`
Button1 = React.memo(Button1) as unknown as typeof Button1

let Button1White = styled(ButtonWhite2)`
  &.MuiButtonBase-root {
    width: 177px; height: 59px;
  }
`
Button1White = React.memo(Button1White) as unknown as typeof Button1White
*/
