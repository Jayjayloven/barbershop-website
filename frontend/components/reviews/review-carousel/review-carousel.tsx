import { useEffect, useState } from "react";
import styles from "./review-carousel.module.css";

const reviews: string[] = ["mock.png", "mock2.jpg", "mock3.jpg"];

function ReviewCarousel() {
  const [reviewPointer, setReviewPointer] = useState(1);

  function createImages() {
    const lastImageIndex = reviews.length - 1;

    const centerImage = reviews[reviewPointer];

    const leftImage =
      reviews[reviewPointer <= 0 ? lastImageIndex : reviewPointer - 1];

    const rightImage =
      reviews[reviewPointer >= reviews.length - 1 ? 0 : reviewPointer + 1];

    return (
      <div className={styles.imageRowContainer}>
        <div className={styles.imageContainer}>
          <img
            src={leftImage}
            className={styles.leftImage}
          />
        </div>
        <div className={styles.imageContainer}>
          <img
            src={centerImage}
            className={styles.centerImage}
          />
        </div>
        <div className={styles.imageContainer}>
          <img
            src={rightImage}
            className={styles.rightImage}
          />
        </div>
      </div>
    );
  }

  function handleButtonClick(direction: string) {
    switch (direction) {
      case "backward":
        reviewPointer <= 0
          ? setReviewPointer(reviews.length - 1)
          : setReviewPointer((prevReviewPointer) => prevReviewPointer - 1);

        break;
      case "forward":
        reviewPointer >= reviews.length - 1
          ? setReviewPointer(0)
          : setReviewPointer((prevReviewPointer) => prevReviewPointer + 1);
        break;
    }
  }

  useEffect(() => {
    console.log(reviewPointer);
  }, [reviewPointer]);

  return (
    <div className={styles.ReviewCarouselContainer}>
      <div className={styles.buttonContainer}>
      <button onClick={() => handleButtonClick("backward")}>backward</button>
      <button onClick={() => handleButtonClick("forward")}>forward</button>
      </div>

      {createImages()}

    </div>
  );
}

// on click change the styling of the photos for the carousel. Forefront image, Background image, Hidden image

// change images to dynamically render?

export default ReviewCarousel;
