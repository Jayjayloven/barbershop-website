import BookingForm from "../../components/booking-form/booking-form";
import DateTimeSelector from "../../components/date-time-selector/date-time-selector";
import styles from './BookPage.module.css'
export const BookPage = () => {
  return (
    <div className={styles.bookPage}>
      <DateTimeSelector />
      <BookingForm />
    </div>
  );
};

export default BookPage
