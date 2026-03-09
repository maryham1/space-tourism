import styles from "./IconButton.module.css";
function IconButton({ open, setOpen }) {
  return (
    <button className={styles.iconButton} onClick={() => setOpen(!open)}>
      {open ? (
        <span>
          <img src="/shared/icon-close.svg" />
        </span>
      ) : (
        <span>
          <img src="/shared/icon-hamburger.svg" />
        </span>
      )}
    </button>
  );
}

export default IconButton;
