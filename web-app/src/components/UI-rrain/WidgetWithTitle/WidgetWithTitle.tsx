import styled from "styled-components";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {CommonStyled} from "src/styles/styled-common";
import col = CommonStyled.col;


const WidgetWithTitle = styled.label`
  width: 100%; height: fit-content;
  ${col};
  gap: 8px;
  align-items: start;
`
export default ReactMemoTyped(WidgetWithTitle)