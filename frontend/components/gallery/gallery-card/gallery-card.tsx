import styles from "./gallery-card.module.css";

interface GalleryCardProps {
  title: string;
  photo: string;
  link?: string;
}

function GalleryCard({ title, photo, link }: GalleryCardProps) {
  return (
    <a href={styles.link}>
      <div className={styles.cardContainer}>
        <img
          className={styles.photoContainer}
          src={photo}
        />
        <div className={styles.titleContainer}>{title}</div>
      </div>
    </a>
  );
}

export default GalleryCard;
