import GalleryCard from "./gallery-card/gallery-card";

import styles from "./gallery.module.css";

function Gallery() {
  return (
    <div className={styles.galleryContainer}>
      <h3>GALLERY</h3>
      <div className={styles.galleryRowsContainer}>
        <div className={styles.galleryRow}>
          <GalleryCard
            title="Low Fades"
            photo="mock.png"
          />
          <GalleryCard
            title="Mid Fades"
            photo="mock.png"
          />
          <GalleryCard
            title="High Fades"
            photo="mock.png"
          />
        </div>
        <div className={styles.galleryRow}>
          <GalleryCard
            title="Low Taper"
            photo="mock.png"
          />
          <GalleryCard
            title="Mid Taper"
            photo="mock.png"
          />
          <GalleryCard
            title="High Taper"
            photo="mock.png"
          />
        </div>
      </div>
    </div>
  );
}

export default Gallery;
