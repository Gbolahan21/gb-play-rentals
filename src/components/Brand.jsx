import { memo } from "react";
import GBLogo from "../images/gb-icon.svg";

function Brand({ onClick, footer = false }) {
  return (
    <button
      className={footer ? "footer-brand brand-button" : "brand"}
      onClick={onClick}
      aria-label="GB Play Rentals home"
    >
      <img src={GBLogo} alt="GB Play Rentals" className="brand-logo" />
      <span className="brand-mark">GB</span>
      {footer ? (
        <span>
          <b>GB PLAY RENTALS</b>
          <small>RENT THE FUN. CREATE THE MEMORIES.</small>
        </span>
      ) : (
        <span>
          GB <b>PLAY RENTALS</b>
          <small>RENT THE FUN. CREATE THE MEMORIES.</small>
        </span>
      )}
    </button>
  );
}

export default memo(Brand);
