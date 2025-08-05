import React, { FC, useEffect, useState } from "react";
import styles from "./GallerySection.module.scss";
import defImg1 from "src/resources/images/default_img_rect.png";
import defImg2 from "src/resources/images/home_page.jpg";

import ImageGallery, { ReactImageGalleryItem } from "react-image-gallery";
import { IImage } from "src/models/Project/IProjectResponseModel";

export interface IGallerySectionProps {
  image: string;
  images: IImage[];
}

/**
 * Функциональный компонент секции для изображений
 * @returns {FC<IGallerySectionProps>} Функциональный компонент
 */
const GallerySection: FC<IGallerySectionProps> = ({ image, images }) => {
  let localImages = [
    {
      original: image || defImg2,
      thumbnail: image || defImg2,
      thumbnailWidth: 117,
      thumbnailHeight: 79,
      originalHeight: 252,
      originalWidth: 371,
    },
  ];

  const newImages =
    images
      ?.map((item) => {
        return {
          original: item.filepath || defImg2,
          thumbnail: item.filepath || defImg2,
          thumbnailWidth: 117,
          thumbnailHeight: 79,
          originalHeight: 252,
          originalWidth: 371,
        };
      })
      .filter((_, index) => {
        return index < 2;
      }) || [];

  localImages = localImages.concat(newImages);

  return (
    <>
      <div className={styles.container}>
        <ImageGallery
          items={localImages}
          showNav={false}
          showFullscreenButton={false}
          showPlayButton={false}
          lazyLoad={true}
        />
      </div>
    </>
  );
};

export default React.memo(GallerySection);
