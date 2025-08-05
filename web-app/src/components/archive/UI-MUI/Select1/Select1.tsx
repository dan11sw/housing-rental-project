import styled from "styled-components";
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import Arrow1DownIc = SimpleSvgIcons.Arrow1DownIc;
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {Select} from "@mui/material";


export let Arrow1DownIc1 = styled(Arrow1DownIc).attrs({
  mainColor: 'black', // icon color
})`
  height: 11px;
  &.MuiSelect-icon {
    top: 50%; translate: 0 -50%; // offset from top
    right: 22px; // offset from right
  }
  &.MuiSelect-iconOpen { // icon state when menu is open
    transform: rotate(180deg);
  }
`
Arrow1DownIc1 = ReactMemoTyped(Arrow1DownIc1)


export let Select1 = styled(Select).attrs({
  variant: 'outlined',
  IconComponent: Arrow1DownIc1,
})`
  &.MuiInputBase-root {
    //background: #F8F8F8;
    width: 100%;
  }
  .MuiOutlinedInput-notchedOutline {
    border: 1px solid #8B8B8B;
    border-radius: 8px;
  }
  &.MuiOutlinedInput-root {
    &.Mui-focused {
      .MuiOutlinedInput-notchedOutline {
        border: 2px solid #8B8B8B; // рамка, когда инпут в фокусе
      }
    }
  }
  .MuiSelect-select.MuiSelect-select.MuiSelect-select {
    box-sizing: border-box;
    height: 59px;
    padding-left: 16px;
    padding-right: 55px;
    font: 500 18px/150% 'Futura PT';
    letter-spacing: 0.05em;
    color: black;
    [data-placeholder-text] {
      color: #8B8B8B;
    }
  }
`
Select1 = ReactMemoTyped(Select1)