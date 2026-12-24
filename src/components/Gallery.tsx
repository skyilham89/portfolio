"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Lightbox from "./Lightbox";
import styles from "./Gallery.module.css";

type Props = {
  images: (string | StaticImageData)[];
  title: string;
};

export default function Gallery({ images, title }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className={styles.grid}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={styles.placeholder}>
            <span className={styles.placeholderPlus}>+</span>
            <span>Add image {i + 1}</span>
            <small>data.ts &rarr; gallery</small>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className={styles.grid}>
        {images.map((src, i) =>
          src ? (
            <button
              key={i}
              className={styles.thumb}
              onClick={() => setLightboxIndex(i)}
              type="button"
            >
              <Image
                src={src}
                alt={`View ${title}, image ${i + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                className={styles.thumbImage}
              />
            </button>
          ) : (
            <div key={i} className={styles.placeholder}>
              <span className={styles.placeholderPlus}>+</span>
              <span>Add image {i + 1}</span>
              <small>data.ts &rarr; gallery</small>
            </div>
          )
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={images.map((src, i) => ({ src, title: `${title}, image ${i + 1}` }))}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
