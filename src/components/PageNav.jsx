
import Logo from "./Logo";
import styles from "./PageNav.module.css";
import { useState } from "react";
import IconButton from "./IconButton";
import PageLink from "./PageLink";
function PageNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.navPage}>
      <Logo />
      <div className={styles.lineDiv}>
        <p className={styles.straigntLine}></p>
        <IconButton open={open} setOpen={setOpen} />
        <PageLink open={open} />
      </div>
    </nav>
  );
}

export default PageNav;
