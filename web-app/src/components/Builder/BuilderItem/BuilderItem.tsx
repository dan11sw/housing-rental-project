import React, { FC } from "react";

export interface IBuilderItem {
    name: string;
    year_found: number;
    passed_object: number;
    build_object: number;
}

const BuilderItem: FC<IBuilderItem> = (param) => {
  return (
    <>
    </>
  );
};

export default React.memo(BuilderItem);
