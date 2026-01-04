import Logo from "../logo/logo";
import styles from "./header.module.css";

function Header() {
  return (
    <div className={styles.HeaderContainer}>
      <div style={{ flex: 1 }}></div>
      <div className={styles.LogoContainer}>
        <Logo></Logo>
      </div>
      <div className={styles.ButtonContainer}>
        <button className={styles.NavButton}>BOOK</button>
        <button className={styles.NavButton}>ABOUT US</button>
      </div>
    </div>
  );
}

export default Header;
