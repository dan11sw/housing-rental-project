import React from "react";
import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import centerStart = CommonStyled.centerStart;
import row = CommonStyled.row;
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;



export type ListItemProps = JSX.IntrinsicElements['div'] & {
    item: {
        image?: string|undefined // image url / data-url
        title: string
        info: number|string
    }
}

const ListItem = React.forwardRef<HTMLDivElement, ListItemProps>((
    { item, ...props  },
    forwardedRef
) => {
    return <Container ref={forwardedRef as any} {...props}>
        <Image src={item.image}/>
        <Title>{item.title}</Title>
        <Info>{item.info}</Info>
    </Container>
})
export default ReactMemoTyped(ListItem)


let Container = styled.div`
  width: 100%; height: 91px;
  ${row};
  column-gap: 16px;
  border-bottom: 1px solid #424041;
`
Container = ReactMemoTyped(Container)

let Image = styled.img`
  height: 100%; aspect-ratio: 1;
  object-position: center;
  object-fit: cover;
`
Image = ReactMemoTyped(Image)

let Title = styled.div`
  ${centerStart};
  flex-grow: 1;
  font: 500 24px var(--font-family-text);
  color: black;
  letter-spacing: 0.05em;
`
Title = ReactMemoTyped(Title)

let Info = styled.div`
  ${centerStart};
  justify-content: end;
  font: 500 18px var(--font-family-text);
  color: #424041;
  letter-spacing: 0.05em;
`
Info = ReactMemoTyped(Info)