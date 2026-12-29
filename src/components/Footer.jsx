import { memo } from "react";
import Brand from "./Brand";

function Footer({ onHome }) {
  return (
    <footer>
      <div className="wrap footer-inner">
        <Brand footer onClick={onHome} />
        <p>Good games make great gatherings.</p>
        <span>
          © {new Date().getFullYear()} GB Play Rentals. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default memo(Footer);
