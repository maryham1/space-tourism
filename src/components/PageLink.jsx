import { NavLink } from "react-router-dom";
import styles from "./PageLink.module.css";
function PageLink({ open }) {
  return (
    <ul className={`${styles.navLink} ${open ? styles.show : ""}`}>
      <li className={styles.navList}>
        <NavLink to="/" className={styles.noDecoration}>
          00 Home
        </NavLink>
      </li>
      <li className={styles.navList}>
        <NavLink to="/destination" className={styles.noDecoration}>
          01 Destination
        </NavLink>
      </li>
      <li className={styles.navList}>
        <NavLink to="/crew" className={styles.noDecoration}>
          02 Crew
        </NavLink>
      </li>
      <li className={styles.navList}>
        <NavLink to="/technology" className={styles.noDecoration}>
          03 Technology
        </NavLink>
      </li>
    </ul>
  );
}

export default PageLink;
