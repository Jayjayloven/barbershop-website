import styles from "./reviews.module.css";
import ReviewCarousel from "./review-carousel/review-carousel";

function Reviews() {
  return (
    <div className={styles.reviewsContainer}>
      <h3>What They Say About Jan Yutuc</h3>

      <ReviewCarousel />
    </div>
  );
}

export default Reviews;
