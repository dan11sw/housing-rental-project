import styled from "styled-components";
import {TileSelectView} from "../TileSelect/TileSelectView";
import {CommonStyled} from "src/styles/styled-common";


export namespace Components {
  
  
  import row = CommonStyled.row;
  import center = CommonStyled.center;
  
  
  
  export const FilterTileSelect = styled(TileSelectView.TileSelect)`
    &.rrainuiFrame {
      ${row};
      gap: 8px;
      
      .rrainuiTile {
        min-width: 44px; height: 44px;
        background: #F8F8F8;
        border: 1px solid #424041;
        border-radius: 8px;
        padding: 4px;
        cursor: pointer;
        ${center};
        font: 450 18px/150% 'Futura PT';
        color: black;
        letter-spacing: 0.05em;

        &[data-highlighted] {
          background: #DEDEDE;
        }
        
      }
    }
  `
  
}