import { memo, useEffect, useState } from "react";
import CompanyInfoSlide from "src/components/HomePage/CompanyInfoSlide";
import TitleSlide from "src/components/HomePage/TitleSlide";
import styled from "styled-components";
import { ReactUtils } from "src/utils/react-utils";
import { CommonStyled } from "src/styles/styled-common";
import page = CommonStyled.page;
import MapHome from "src/components/HomePage/MapHome";
import ObjectListHome from "src/components/HomePage/ObjectListHome";
import BuilderSearchPage from "../Builder/BuilderSearchPage";
import { H2 } from "./styled";

/**
 * Главная страница веб-приложения
 * @returns {JSX.Element} Функциональный компонент
 */
const HomePage = () => {
  const [selectIndex, setSelectIndex] = useState(-1);
  const setIndex = (index) => {
    if (selectIndex === index) {
      setSelectIndex(-1);
    } else {
      setSelectIndex(index);
    }
  };

  return (
    <Page>
      <TitleSlide />
      <CompanyInfoSlide />
      <H2>Объекты</H2>
      <ObjectListHome select={selectIndex} setIndex={setIndex} />
      <MapHome select={selectIndex} setIndex={setIndex} />
      <H2>Застройщики</H2>
      <BuilderSearchPage />
    </Page>
  );
};
export default memo(HomePage);

const Page = styled.div`
  ${page};
`;
