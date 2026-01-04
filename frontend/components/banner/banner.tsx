import styles from "./banner.module.css";

interface BannerProps {
  text: string;
}

function Banner({ text }: BannerProps) {
  return <div className={styles.BannerContainer}>{text}</div>;
}

export default Banner;
