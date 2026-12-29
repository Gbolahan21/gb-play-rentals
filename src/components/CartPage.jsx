import { memo } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMoney } from "../utils/formatters";
import DepositNotice from "./DepositNotice";
import OrderSummary from "./OrderSummary";

function CartPage({
  items,
  totals,
  customer,
  onCustomerChange,
  onQuantityChange,
  onRemove,
  onBrowse,
  onCheckout,
}) {
  const hasItems = items.length > 0;

  return (
    <main className="wrap page-main">
      <button className="back" onClick={onBrowse}>
        ← Continue browsing
      </button>
      <div className="page-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>
          Your cart<span>.</span>
        </h1>
        <p>Review your games and order total before checkout.</p>
      </div>
      {!hasItems ? (
        <div className="empty">
          <ShoppingBag size={42} />
          <h2>Your cart is waiting for fun.</h2>
          <p>Add a few games to get your picnic or hangout started.</p>
          <button className="btn primary" onClick={onBrowse}>
            Explore games <ArrowRight size={17} />
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="cart-info">
                  <span className="category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>
                    {formatMoney(item.price)} <small>/ game</small>
                  </p>
                  <div className="quantity">
                    <button
                      onClick={() => onQuantityChange(item.id, -1)}
                      aria-label={`Decrease ${item.name}`}
                    >
                      <Minus size={15} />
                    </button>
                    <b>{item.quantity}</b>
                    <button
                      onClick={() => onQuantityChange(item.id, 1)}
                      aria-label={`Increase ${item.name}`}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
                <div className="item-end">
                  <b>{formatMoney(item.lineTotal)}</b>
                  <button className="remove" onClick={() => onRemove(item.id)}>
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </article>
            ))}
            <DepositNotice />
          </section>
          <OrderSummary
            totals={totals}
            customer={customer}
            onCustomerChange={onCustomerChange}
            onCheckout={onCheckout}
          />
        </div>
      )}
    </main>
  );
}

export default memo(CartPage);
