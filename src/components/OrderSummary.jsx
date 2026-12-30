import { memo } from "react";
import { MessageCircle } from "lucide-react";
import { formatMoney } from "../utils/formatters";

function OrderSummary({ totals, customer, onCustomerChange, onCheckout }) {
  const updateField = (event) =>
    onCustomerChange(event.target.name, event.target.value);
  const canCheckout =
    customer.name.trim() &&
    customer.phone.trim() &&
    customer.location.trim() &&
    customer.date;

  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <div className="sum-line">
        <span>Game rental fees</span>
        <b>{formatMoney(totals.rentalSubtotal)}</b>
      </div>
      <div className="sum-line">
        <span>Delivery fee</span>
        <b>{formatMoney(totals.deliveryFee)}</b>
      </div>
      <div className="sum-line">
        <span>Refundable damage deposit (30%)</span>
        <b>{formatMoney(totals.refundableDeposit)}</b>
      </div>
      <div className="sum-total">
        <span>Total to pay</span>
        <strong>{formatMoney(totals.grandTotal)}</strong>
      </div>
      <p className="summary-hint">
        Your refundable deposit is included in the total above.
      </p>

      <h3 className="details-title">Your details</h3>
      <label>
        Full name
        <input
          name="name"
          value={customer.name}
          onChange={updateField}
          placeholder="Your name"
          autoComplete="name"
        />
      </label>
      <label>
        Phone number
        <input
          name="phone"
          type="tel"
          value={customer.phone}
          onChange={updateField}
          placeholder="e.g. 08012345678"
          autoComplete="tel"
        />
      </label>
      <label>
        Delivery location
        <input
          name="location"
          value={customer.location}
          onChange={updateField}
          placeholder="Area, street, city"
          autoComplete="street-address"
        />
      </label>
      <label>
        Rental / event date
        <input
          name="date"
          type="date"
          value={customer.date}
          onChange={updateField}
        />
      </label>
      <label>
        Additional notes
        <textarea
          name="notes"
          value={customer.notes}
          onChange={updateField}
          placeholder="Tell us about your event (optional)"
          rows="2"
        />
      </label>
      <div className="game-guide-note">
        <h4>🎲 Your Game Guide Is Included!</h4>
        <p>
          After your payment is successful and your order is confirmed,
          we&apos;ll send you a PDF game guide with instructions on how to
          play your rented games.
        </p>
      </div>
      <button
        className="btn primary full"
        onClick={onCheckout}
        disabled={!canCheckout}
      >
        Checkout on WhatsApp <MessageCircle size={18} />
      </button>
      <p className="secure-note">
        You&apos;ll review availability and complete payment with us on
        WhatsApp. No payment is collected on this website.
      </p>
    </aside>
  );
}

export default memo(OrderSummary);
