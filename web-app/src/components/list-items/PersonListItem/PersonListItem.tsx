import React from "react";
import styled from "styled-components";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {CommonStyled} from "src/styles/styled-common";
import row = CommonStyled.row;
import col = CommonStyled.col;



export type PersonListItemProps = JSX.IntrinsicElements['div'] & {
    client: {
        ava?: string|undefined
        fio: string
        projectsCnt: number|string
        objectCnt: number|string
    }
}

const PersonListItem = React.forwardRef<HTMLDivElement, PersonListItemProps>((
    { client, ...props  },
    forwardedRef
) => {
    return <Container ref={forwardedRef as any} {...props}>
        <Image src={client.ava}/>
        <TextDataWrapper>
            <Fio>{client.fio}</Fio>
            <Info>{client.projectsCnt} проекта, {client.objectCnt} объектов</Info>
        </TextDataWrapper>
    </Container>
})
export default ReactMemoTyped(PersonListItem)


let Container = styled.div`
  width: 100%; height: 105px;
  ${row};
  align-items: center;
  padding-left: 8px;
  gap: 16px;
  border-bottom: 1px solid #424041;
`
Container = ReactMemoTyped(Container)

let Image = styled.img`
  width: 80px; height: 80px;
  border-radius: 50%;
  object-position: center;
  object-fit: cover;
`
Image = ReactMemoTyped(Image)

let TextDataWrapper = styled.div`
  display: contents;
  @media (max-width: 900px) {
    ${col};
    gap: 8px;
  } 
`

let Fio = styled.div`
  flex-grow: 1;
  font: 500 24px var(--font-family-text);
  color: black;
  letter-spacing: 0.05em;
`
Fio = ReactMemoTyped(Fio)

let Info = styled.div`
  justify-content: end;
  font: 500 18px var(--font-family-text);
  color: #424041;
  letter-spacing: 0.05em;
`
Info = ReactMemoTyped(Info)