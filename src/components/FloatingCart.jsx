import { memo } from "react";
import { ShoppingBag } from "lucide-react";
import { formatMoney } from "../utils/formatters";

function FloatingCart({ itemCount, subtotal, onClick }) {
  if (!itemCount) return null;
  return (
    <button className="floating-cart" onClick={onClick}>
      <ShoppingBag size={19} /> View cart <b>{itemCount}</b>
      <span>{formatMoney(subtotal)}</span>
    </button>
  );
}

export default memo(FloatingCart);
