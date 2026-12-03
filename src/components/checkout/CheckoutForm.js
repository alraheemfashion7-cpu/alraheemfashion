"use client";

import { useState, useActionState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  MapPin,
  CreditCard,
  StickyNote,
  Banknote,
  Landmark,
  Loader2,
  Lock,
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  UploadCloud,
  X,
  FileCheck2,
} from "lucide-react";
import { placeOrder } from "@/app/actions/checkout";
import OrderSummary from "./OrderSummary";

const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar",
  "Quetta", "Hyderabad", "Sialkot", "Gujranwala", "Bahawalpur", "Sargodha", "Sukkur",
];

const BANK_DETAILS = {
  bankName: "United Bank Limited (UBL)",
  accountTitle: "Al Raheem Fashion",
  accountNumber: "2220397461996",
  iban: "PK15UNIL0109000397461996",
};

const money = (value) => `Rs. ${Number(value).toLocaleString("en-PK")}`;

function Field({ label, name, error, hint, children }) {
  return (
    <div className={`shopmate-field-chkad ${error ? "invalid-chkad" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error ? <small className="err-chkad">{error}</small> : hint && <small>{hint}</small>}
    </div>
  );
}

export default function CheckoutForm({ items, subtotal, shipping, freeMin, defaults }) {
  const [state, formAction, isPending] = useActionState(placeOrder, null);
  const [paymentMethod, setPaymentMethod] = useState(defaults?.payment_method || "bank");
  const [copiedField, setCopiedField] = useState("");
  const [receiptName, setReceiptName] = useState("");
  const [popupOpen, setPopupOpen] = useState(false);

  const errors = state?.errors || {};
  const v = (key) => state?.values?.[key] ?? defaults[key] ?? "";
  const total = subtotal + shipping;

  useEffect(() => {
    if (state?.message) {
      setPopupOpen(true);
    }
  }, [state?.message, state?.timestamp]);

  const handleCopy = async (text, fieldName) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleReceiptChange = (e) => {
    const file = e.target.files?.[0];
    setReceiptName(file ? file.name : "");
  };

  const isSchemaError =
    state?.message?.toLowerCase().includes("schema cache") ||
    state?.message?.toLowerCase().includes("transaction_id");

  return (
    <>
      <form
        id="shopmate-checkout-form"
        action={formAction}
        encType="multipart/form-data"
        className="shopmate-grid-chkad"
      >
        <div className="shopmate-main-chkad">
          {state?.message && (
            <div className="shopmate-alert-chkad" role="alert">
              <AlertCircle size={18} />
              <span>{state.message}</span>
            </div>
          )}

          {/* 1. Contact */}
          <section className="shopmate-card-chkad">
            <header>
              <span className="num-chkad">1</span>
              <div>
                <h2>Contact details</h2>
                <p>We will use these to confirm and deliver your order.</p>
              </div>
              <User size={20} className="icon-chkad" />
            </header>

            <div className="shopmate-fields-chkad">
              <Field label="Full name" name="full_name" error={errors.full_name}>
                <input
                  id="full_name"
                  name="full_name"
                  defaultValue={v("full_name")}
                  placeholder="e.g. Shahdin Salman"
                  autoComplete="name"
                  required
                />
              </Field>
              <Field label="Mobile number" name="phone" error={errors.phone} hint="Our rider will call this number.">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  defaultValue={v("phone")}
                  placeholder="0300 1234567"
                  autoComplete="tel"
                  required
                />
              </Field>
              <Field label="Email address" name="email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={v("email")}
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  className="full-chkad"
                />
              </Field>
            </div>
          </section>

          {/* 2. Shipping */}
          <section className="shopmate-card-chkad">
            <header>
              <span className="num-chkad">2</span>
              <div>
                <h2>Delivery address</h2>
                <p>Where should we send your order?</p>
              </div>
              <MapPin size={20} className="icon-chkad" />
            </header>

            <div className="shopmate-fields-chkad">
              <Field label="City" name="city" error={errors.city}>
                <input
                  id="city"
                  name="city"
                  list="shopmate-cities"
                  defaultValue={v("city")}
                  placeholder="Select or type your city"
                  autoComplete="address-level2"
                  required
                />
                <datalist id="shopmate-cities">
                  {CITIES.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>
              </Field>
              <Field label="Postal code (optional)" name="postal_code" error={errors.postal_code}>
                <input
                  id="postal_code"
                  name="postal_code"
                  inputMode="numeric"
                  defaultValue={v("postal_code")}
                  placeholder="e.g. 75400"
                  autoComplete="postal-code"
                />
              </Field>
              <Field
                label="Complete address"
                name="address"
                error={errors.address}
                hint="House or flat number, street, area and a nearby landmark."
              >
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  defaultValue={v("address")}
                  placeholder="House #12, Street 4, Block 6, near ..."
                  autoComplete="street-address"
                  required
                  className="full-chkad"
                />
              </Field>
            </div>
          </section>

          {/* 3. Payment */}
          <section className="shopmate-card-chkad">
            <header>
              <span className="num-chkad">3</span>
              <div>
                <h2>Payment method</h2>
                <p>Transfer directly or pay cash on delivery.</p>
              </div>
              <CreditCard size={20} className="icon-chkad" />
            </header>

            <div className="shopmate-pay-chkad">
              {/* Direct Bank Transfer */}
              <label
                className={`option-chkad ${paymentMethod === "bank" ? "selected-chkad" : ""}`}
                onClick={() => setPaymentMethod("bank")}
              >
                <input
                  type="radio"
                  name="payment_method"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                />
                <span className="pay-icon-chkad"><Landmark size={20} /></span>
                <div>
                  <strong>Direct Bank Transfer (IBFT / Raast)</strong>
                  <small>Transfer directly to Al Raheem Fashion bank account.</small>
                </div>
                {paymentMethod === "bank" && <span className="tick-chkad"><Check size={14} /></span>}
              </label>

              {paymentMethod === "bank" && (
                <div className="shopmate-paybox-chkad">
                  <p className="shopmate-paynote-chkad">
                    Please transfer <strong>{money(total)}</strong> via Raast, IBFT, JazzCash, or Easypaisa to the official account below and submit your Transaction ID + payment screenshot:
                  </p>

                  <div className="shopmate-bankgrid-chkad">
                    <div className="shopmate-bankrow-chkad">
                      <span>Bank Name</span>
                      <strong>{BANK_DETAILS.bankName}</strong>
                    </div>

                    <div className="shopmate-bankrow-chkad">
                      <span>Account Title</span>
                      <strong>{BANK_DETAILS.accountTitle}</strong>
                    </div>

                    <div className="shopmate-bankrow-chkad">
                      <span>Account Number</span>
                      <div className="shopmate-copywrap-chkad">
                        <strong>{BANK_DETAILS.accountNumber}</strong>
                        <button
                          type="button"
                          onClick={() => handleCopy(BANK_DETAILS.accountNumber, "acc")}
                          className="shopmate-copybtn-chkad"
                        >
                          {copiedField === "acc" ? <Check size={13} /> : <Copy size={13} />}
                          {copiedField === "acc" ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>

                    <div className="shopmate-bankrow-chkad">
                      <span>IBAN Number</span>
                      <div className="shopmate-copywrap-chkad">
                        <strong>{BANK_DETAILS.iban}</strong>
                        <button
                          type="button"
                          onClick={() => handleCopy(BANK_DETAILS.iban, "iban")}
                          className="shopmate-copybtn-chkad"
                        >
                          {copiedField === "iban" ? <Check size={13} /> : <Copy size={13} />}
                          {copiedField === "iban" ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="shopmate-fields-chkad" style={{ marginTop: "12px" }}>
                    <Field
                      label="Transaction ID / Reference Number"
                      name="transaction_id"
                      error={errors.transaction_id}
                      hint="Enter exact TID / Reference ID from your bank or wallet slip (min 6 chars)."
                    >
                      <input
                        id="transaction_id"
                        name="transaction_id"
                        defaultValue={v("transaction_id")}
                        placeholder="e.g. TID-9845123654"
                        required={paymentMethod === "bank"}
                      />
                    </Field>

                    <Field
                      label="Payment Receipt / Screenshot (Optional)"
                      name="payment_receipt"
                      error={errors.payment_receipt}
                      hint="Upload JPG, PNG or WEBP slip (max 5MB) for faster verification."
                    >
                      <label htmlFor="payment_receipt" className="shopmate-upload-chkad">
                        {receiptName ? <FileCheck2 size={18} /> : <UploadCloud size={18} />}
                        <span>{receiptName || "Choose payment screenshot"}</span>
                        <input
                          id="payment_receipt"
                          name="payment_receipt"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleReceiptChange}
                          hidden
                        />
                      </label>
                    </Field>
                  </div>
                </div>
              )}

              {/* Cash on Delivery */}
              <label
                className={`option-chkad ${paymentMethod === "cod" ? "selected-chkad" : ""}`}
                onClick={() => setPaymentMethod("cod")}
              >
                <input
                  type="radio"
                  name="payment_method"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span className="pay-icon-chkad"><Banknote size={20} /></span>
                <div>
                  <strong>Cash on Delivery</strong>
                  <small>Pay in cash when you receive your order.</small>
                </div>
                {paymentMethod === "cod" && <span className="tick-chkad"><Check size={14} /></span>}
              </label>
            </div>
            {errors.payment_method && <small className="err-chkad">{errors.payment_method}</small>}
          </section>

          {/* 4. Notes */}
          <section className="shopmate-card-chkad">
            <header>
              <span className="num-chkad">4</span>
              <div>
                <h2>Order notes</h2>
                <p>Optional. Delivery timing, gate instructions and so on.</p>
              </div>
              <StickyNote size={20} className="icon-chkad" />
            </header>
            <Field label="Notes" name="notes" error={errors.notes}>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                maxLength={500}
                defaultValue={v("notes")}
                placeholder="Anything we should know?"
              />
            </Field>
          </section>

          <Link href="/cart" className="shopmate-back-chkad">
            <ArrowLeft size={15} /> Back to cart
          </Link>
        </div>

        <OrderSummary items={items} subtotal={subtotal} shipping={shipping} freeMin={freeMin}>
          <button type="submit" className="shopmate-place-chkad" disabled={isPending}>
            {isPending ? <Loader2 size={18} className="spin-chkad" /> : <Lock size={17} />}
            {isPending ? "Placing your order..." : `Place order · ${money(total)}`}
          </button>
        </OrderSummary>

        <div className="shopmate-mobilebar-chkad">
          <div>
            <small>Total</small>
            <strong>{money(total)}</strong>
          </div>
          <button type="submit" disabled={isPending}>
            {isPending ? <Loader2 size={17} className="spin-chkad" /> : <Lock size={16} />}
            {isPending ? "Placing..." : "Place order"}
          </button>
        </div>
      </form>

      {/* Premium Error / Notice Popup Modal */}
      {popupOpen && state?.message && (
        <div
          className="shopmate-modal-backdrop-chkad"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-popup-title"
          onClick={() => setPopupOpen(false)}
        >
          <div className="shopmate-modal-card-chkad" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="shopmate-modal-close-chkad"
              onClick={() => setPopupOpen(false)}
              aria-label="Close popup"
            >
              <X size={18} />
            </button>

            <div className="shopmate-modal-icon-chkad">
              <AlertCircle size={24} />
            </div>

            <h3 id="checkout-popup-title">
              {isSchemaError ? "Database Schema Sync Required" : "Order Could Not Be Placed"}
            </h3>

            <p className="shopmate-modal-msg-chkad">{state.message}</p>

            {isSchemaError && (
              <div className="shopmate-modal-tip-chkad">
                Run <code>NOTIFY pgrst, &apos;reload schema&apos;;</code> in Supabase SQL Editor after adding <code>transaction_id</code> to <code>orders</code>.
              </div>
            )}

            <div className="shopmate-modal-actions-chkad">
              <button
                type="button"
                className="shopmate-modal-btn-chkad"
                onClick={() => setPopupOpen(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}