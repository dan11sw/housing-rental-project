import React, {useState} from "react";
import css from './ObjectInfoPage.module.scss'
import Space from "src/components/Space";
import InfoItem from "./components/InfoItem/InfoItem";
import ModalImageViewer from "src/components/ModalImageViewer/ModalImageViewer";
import {MockData} from "./mock-data";
import {FlatsTable} from "./components/FlatsTable/FlatsTable";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import rowWrap = CommonStyled.rowWrap;
import pageElement = CommonStyled.pageElement;
import ButtonGrey from "src/components/UI-rrain/Buttons/ButtonGrey";
import ButtonLightCherry from "src/components/UI-rrain/Buttons/ButtonLightCherry/ButtonLightCherry";
import Gallery2then3 from "src/components/Gallery/Gallery2then3";





const ObjectInfoPage = () => {

    const onImage = (url: string) => {
        setModalImage(url)
    }
    const [modalImage, setModalImage] = useState(null as string|null)
    const onCloseModal = () => setModalImage(null)

    return <>

        { modalImage && <ModalImageViewer
          onClose={onCloseModal}
          images={MockData.photos}
          defaultSelectedImage={modalImage}
        /> }

        <div className={css.page}>

            <Space h={64}/>

            <div className={css.objectFullInfoContainer}>

                <div className={css.photosContainer}>

                    <div className={css.objectName}>Название объекта</div>

                    <Space h={8}/>

                    <div className={css.developerAndAddress}>
                        <div className={css.name}>Название застройщика</div>
                        <div className={css.address}>Сочи, ул. Яна Фабрициуса, 33</div>
                    </div>

                    <Space h={34}/>
    
                    <div className={css.imagesContainer}>
                        <Gallery2then3 images={MockData.photos} onSelect={onImage}/>
                    </div>

                </div>

                <div className={css.infoContainer}>
                    { MockData.objectInfo.map(it=><InfoItem key={it.title} title={it.title} items={it.items}/>) }
                </div>

            </div>

            <Space h={106}/>

            <div className={css.tablesTitle}>Таблица квартир</div>

            <Space h={24}/>

            <div className={css.legend}>
                <div className={css.item}>
                    <div className={css.color} style={{ background: FlatsTable.flatColors.free.bgc }}/>
                    <div className={css.name}>Свободные</div>
                </div>
                <div className={css.item}>
                    <div className={css.color} style={{ background: FlatsTable.flatColors.promotions.bgc }}/>
                    <div className={css.name}>Акции</div>
                </div>
                <div className={css.item}>
                    <div className={css.color} style={{ background: FlatsTable.flatColors.reserve.bgc }}/>
                    <div className={css.name}>Резерв</div>
                </div>
                <div className={css.item}>
                    <div className={css.color} style={{ background: FlatsTable.flatColors.sold.bgc }}/>
                    <div className={css.name}>Проданные</div>
                </div>
                { /*
                    <div className={css.item}>
                        <div className={css.color} style={{ background: '#e9e9e9' }}/>
                        <div className={css.name}>Недоступны</div>
                    </div>
                */ }
                
            </div>

            <Space h={24}/>

            <div className={css.flats}>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>

                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
                <FlatsTable.FlatsTable floors={MockData.floors} flats={MockData.flats}/>
            </div>
            
            <Space h={64}/>

            <BottomButtons>
                <ButtonLightCherry style={{ width: 399, height: 75 }}>Создать</ButtonLightCherry>
                <ButtonGrey style={{ width: 399, height: 75 }}>Забронировать</ButtonGrey>
            </BottomButtons>
            
            <Space h='4em'/>
            
        </div>
    </>
}
export default ReactMemoTyped(ObjectInfoPage)


let BottomButtons = styled.div`
    ${pageElement};
    ${rowWrap};
    gap: 8px;
    justify-content: end;
`