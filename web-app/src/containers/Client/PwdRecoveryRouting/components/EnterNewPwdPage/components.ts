import styled from "styled-components";
import ButtonLightCherry from "src/components/UI-rrain/Buttons/ButtonLightCherry/ButtonLightCherry";
import {CommonStyled} from "src/styles/styled-common";
import page = CommonStyled.page;
import pageElement = CommonStyled.pageElement;
import center = CommonStyled.center;
import col = CommonStyled.col;


export namespace Components {
  
  
  
  export const Page = styled.main`
    ${page}
  `
  
  
  export const PageElement = styled.section`
    ${pageElement};
    min-height: 100vh;
    ${center};
  `
  
  
  export const Content = styled.div`
    ${col};
    max-width: fit-content; width: 100%;
    height: fit-content;
    place-items: center;
    gap: 24px;
  `
  
  
  export const Title = styled.h1`
    margin: 0;
    font: 500 36px/129% 'Futura PT';
    color: black;
  `
  
  
  export const Subcontent = styled.div`
    ${col};
    max-width: 342px; width: 100%;
    height: fit-content;
    gap: 24px;
  `
  
  
  export const Button = styled(ButtonLightCherry)`
    margin-top: 8px;
  `
  
  export const PageMessage = styled.div`
    font: 500 18px/150% 'Futura PT';
    color: black;
    letter-spacing: 0.05em;
  `
  export const RedirectMessage = styled.div`
    font: 500 18px/150% 'Futura PT';
    color: black;
    letter-spacing: 0.05em;
    cursor: pointer;
    &:hover{
      text-decoration: underline;
    }
  `
  
}