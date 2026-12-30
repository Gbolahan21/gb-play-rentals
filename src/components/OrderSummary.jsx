
import { memo } from "react";
import { MessageCircle } from "lucide-react";
import { formatMoney } from "../utils/formatters";

function OrderSummary({ totals, customer, onCustomerChange, onCheckout }) {
  const updateField = (event) =>
    onCustomerChange(event.target.name, event.target.value);

  const validDates =
    customer.startDate &&
    customer.endDate &&
    customer.endDate >= customer.startDate;

  const canCheckout =
    customer.name.trim() &&
    customer.phone.trim() &&
    customer.location.trim() &&
    validDates;

  const returnDate = validDates
    ? (() => {
        const [year, month, day] = customer.endDate.split("-").map(Number);
        const date = new Date(year, month - 1, day + 1);

        return date.toLocaleDateString("en-NG", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      })()
    : "";

  const discountLabel =
    totals.discountRate === null
      ? "Custom quotation"
      : `${Math.round(totals.discountRate * 100)}%`;

  return (
    <aside className="summary">
      <h2>Order summary</h2>

      <div className="sum-line">
        <span>Daily game rental fees</span>
        <b>{formatMoney(totals.dailyRentalSubtotal)}</b>
      </div>

      <div className="sum-line">
        <span>Rental duration</span>
        <b>{validDates ? `${totals.rentalDays} day(s)` : "Select dates"}</b>
      </div>

      <div className="sum-line">
        <span>Rental subtotal</span>
        <b>{formatMoney(totals.rentalSubtotal)}</b>
      </div>

      <div className="sum-line">
        <span>Multi-day discount ({discountLabel})</span>
        <b>
          {totals.requiresCustomQuote
            ? "To be quoted"
            : `−${formatMoney(totals.discountAmount)}`}
        </b>
      </div>

      <div className="sum-line">
        <span>Discounted rental fees</span>
        <b>
          {totals.requiresCustomQuote
            ? "Custom quotation"
            : formatMoney(totals.discountedRentalTotal)}
        </b>
      </div>

      <div className="sum-line">
        <span>Delivery fee</span>
        <b>{formatMoney(totals.deliveryFee)}</b>
      </div>

      <div className="sum-line">
        <span>Refundable damage deposit (30%)</span>
        <b>
          {totals.requiresCustomQuote
            ? "To be confirmed"
            : formatMoney(totals.refundableDeposit)}
        </b>
      </div>

      <div className="sum-total">
        <span>
          {totals.requiresCustomQuote ? "Estimated quotation" : "Total to pay"}
        </span>
        <strong>
          {totals.requiresCustomQuote
            ? "Request a quote"
            : formatMoney(totals.grandTotal)}
        </strong>
      </div>

      <p className="summary-hint">
        {totals.requiresCustomQuote
          ? "Your rental price and refundable deposit will be confirmed on WhatsApp."
          : "Your refundable deposit is included in the total above."}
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
        Rental start date
        <input
          name="startDate"
          type="date"
          value={customer.startDate}
          min={new Date().toLocaleDateString("en-CA")}
          onChange={updateField}
        />
      </label>

      <label>
        Final rental day
        <input
          name="endDate"
          type="date"
          value={customer.endDate}
          min={customer.startDate || new Date().toLocaleDateString("en-CA")}
          onChange={updateField}
        />
      </label>

      {validDates && (
        <p className="summary-hint">
          Return deadline: {returnDate} by 12 noon.
        </p>
      )}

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
        {totals.requiresCustomQuote
          ? "Request quotation on WhatsApp"
          : "Checkout on WhatsApp"}
        <MessageCircle size={18} />
      </button>

      <p className="secure-note">
        You&apos;ll review availability and complete payment with us on
        WhatsApp. No payment is collected on this website.
      </p>
    </aside>
  );
}

export default memo(OrderSummary);
