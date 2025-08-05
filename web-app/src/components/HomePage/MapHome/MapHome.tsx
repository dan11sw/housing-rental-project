import { FC, memo, useEffect, useState } from "react";
import styles from "./MapHome.module.css";
import MapComponent from "src/components/Map/MapComponent";
import MapSearch from "../MapSearch";
import MapObject from "../MapObject";
import { useAppSelector } from "src/hooks/redux.hook";

export interface IMapHomeProps {
  select: number;
  setIndex: (number) => void;
}

const MapHome: FC<IMapHomeProps> = ({ select, setIndex }) => {
  const filterHomeSelector = useAppSelector((s) => s.userFilterHomeReducer);

  return (
    <>
      <div className={styles.container}>
        <MapSearch setIndex={setIndex} />
        <div className={styles.mapBox}>
          {filterHomeSelector.objects.length === 0 && (
            <MapObject
              objects={[]}
              defaultLatLng={undefined}
              selectObject={-1}
              setIndex={() => {}}
            />
          )}
          {filterHomeSelector.objects.length !== 0 && (
            <MapObject
              objects={filterHomeSelector.objects}
              defaultLatLng={undefined}
              selectObject={select}
              setIndex={setIndex}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default memo(MapHome);
