import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import Card from "src/components/UI-rrain/Card/Card";
import CardTitleH4 from "src/components/UI-rrain/Card/CardTitleH4";
import ButtonLightCherry from "src/components/archive/UI-MUI/ButtonLightCherry/ButtonLightCherry";
import WidgetWithTitle from "src/components/UI-rrain/WidgetWithTitle/WidgetWithTitle";
import WidgetTitle from "src/components/UI-rrain/WidgetWithTitle/WidgetTitle";
import Input from "src/components/archive/UI-MUI/Input/Input";
import {MenuItem, Select} from "@mui/material";
import {mockData} from "./mockData";
import React, {useState} from "react";
import {Select1} from "src/components/archive/UI-MUI/Select1/Select1";




const ContactARealtorCard = () => {
  
  
  const [project, setProject] = useState({ id: null, value: ''})
  const onProject = (ev) => {
    setProject(ev.target.value)
  }
  
  
  return <form style={{ display: 'contents' }} onSubmit={ev=>ev.preventDefault()}>
    <ContactARealtorCardElement>
      <CardTitleH4 style={{alignSelf: 'center'}}>Свяжитесь с риелотором</CardTitleH4>
      <WidgetWithTitle>
        <WidgetTitle>Риелтор</WidgetTitle>
        <Input placeholder='ФИО/ID риелотора' />
      </WidgetWithTitle>
      <WidgetWithTitle>
        <WidgetTitle>Какая недвижимость?</WidgetTitle>
        <Select1
          displayEmpty
          value={project}
          onChange={onProject}
          renderValue={(selected: any)=>{
            const s = selected as { id: string|null, value: string }
            if (s.id===null){
              return <span data-placeholder-text>Тип недвижимости</span>
            }
            return s.value
          }}
        >
          <MenuItem value={{ id: null, name: ''} as any}>
            <em>Не выбрано</em>
          </MenuItem>
          { mockData.realEstateVariants.map(it=><MenuItem key={it.id} value={it as any}>{it.value}</MenuItem>) }
        </Select1>
      </WidgetWithTitle>
      <WidgetWithTitle>
        <WidgetTitle>В каком городе</WidgetTitle>
        <Input placeholder='Город или регион' />
      </WidgetWithTitle>
      <WidgetWithTitle>
        <WidgetTitle>Ваше имя</WidgetTitle>
        <Input placeholder='Иван' />
      </WidgetWithTitle>
      <WidgetWithTitle>
        <WidgetTitle>Номер для обратной связи</WidgetTitle>
        <Input placeholder='+7 (999) 999-00-00' />
      </WidgetWithTitle>
      <WidgetWithTitle>
        <WidgetTitle>Комментарий (необязательно)</WidgetTitle>
        <Input placeholder='Ищу квартиру для молодой семьи...' />
      </WidgetWithTitle>
      <SubmitButton type='submit'>Оставить заявку</SubmitButton>
    </ContactARealtorCardElement>
  </form>
}
export default ReactMemoTyped(ContactARealtorCard)



let ContactARealtorCardElement = styled.section.attrs({ as: Card })`
  width: 100%; max-width: 463px;
  gap: 16px;
  //padding-left: 31.5px;
  //padding-right: 31.5px;
`
ContactARealtorCardElement = ReactMemoTyped(ContactARealtorCardElement)


let SubmitButton = styled(ButtonLightCherry)`
 &.MuiButton-root {
   width: 100%;
   margin-top: 32px;
 }
`
SubmitButton = ReactMemoTyped(SubmitButton)
