import { memo } from "react";
import { ShieldCheck } from "lucide-react";

function DepositNotice() {
  return (
    <div className="deposit-note">
      <ShieldCheck size={22} />
      <div>
        <b>About your 30% refundable damage deposit</b>
        <p>
          A refundable deposit equal to 30% of your game rental subtotal is
          added as security against damage or loss. When all rented games are
          returned in good condition, the full deposit is refunded. If any item
          is damaged or lost, a fair deduction may be made for the repair or
          replacement cost, and the details will be explained to you.
        </p>
      </div>
    </div>
  );
}

export default memo(DepositNotice);
