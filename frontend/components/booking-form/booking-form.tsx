import styles from "./booking-form.module.css";

export const BookingForm = () => {
  return (
    <div className={styles.bookingFormContainer}>
      <form
        action="submit"
        className={styles.bookingForm}
      >
        <input
          type="text"
          id="firstName"
          placeholder="First Name"
        />
        <input
          type="text"
          id="lastName"
          placeholder="Last Name"
        />
        <input
          type="email"
          id="email"
          placeholder="Email"
        />
        <input
          type="text"
          maxLength={10}
          id="email"
          placeholder="Phone Number"
        />
        <textarea
          id="message"
          placeholder="Message"
        />
      </form>
    </div>
  );
};

export default BookingForm;
