import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import {ReactUtils} from "src/utils/react-utils";
import col = CommonStyled.col;
import ReactMemoTyped = ReactUtils.ReactMemoTyped;


const Card = styled.div`
  background: #F8F8F8;
  padding: 16px;
  ${col};
  gap: 32px;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(4px);
  border-radius: 8px;
`
export default ReactMemoTyped(Card)