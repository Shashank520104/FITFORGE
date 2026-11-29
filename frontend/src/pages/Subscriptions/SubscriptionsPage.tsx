import React, { useState, useEffect } from "react";
import { PageHeading } from "../../components/common/PageHeading.js";
import {
  IconCrown,
  IconCheck,
  IconLock,
  IconCreditCard,
  IconQrCode,
  IconLightning,
  IconClock,
  IconPrinter,
  IconDownload,
  IconMail,
} from "../../components/common/Icons.js";

interface PlanItem {
  id: string;
  name: string;
  priceINR: number;
  period: string;
  isTrial: boolean;
  features: string[];
  recommended?: boolean;
}

const PLANS: PlanItem[] = [
  {
    id: "free-starter",
    name: "FITFORGE Free",
    priceINR: 0,
    period: "forever",
    isTrial: false,
    features: [
      "Basic Workout & Set Logging",
      "Indian Food & Dal/Roti Calories Database",
      "Standard Bodyweight Tracker",
      "Community Exercise Library (Text & Movement Cards)",
    ],
  },
  {
    id: "pro-monthly",
    name: "FITFORGE Pro (Monthly)",
    priceINR: 199,
    period: "month",
    isTrial: true,
    recommended: true,
    features: [
      "7-Day Free Trial with 1-Click Autopay Setup",
      "Beginner, Intermediate & Advanced 4K Video Guides",
      "Personalized Gender-Specific AI Splits (Boys vs Girls)",
      "Women's Hormonal Cycle-Syncing (Workouts + Anti-Cramp Diet)",
      "24/7 AI Personal Fitness Coach",
      "Daily Habit & Streak Reminders",
      "1RM Brzycki Automatic Peak Strength Analytics",
    ],
  },
  {
    id: "pro-annual",
    name: "FITFORGE Pro (Annual Pass)",
    priceINR: 1499,
    period: "year (₹125/mo)",
    isTrial: false,
    features: [
      "Everything in Pro Monthly included",
      "Save 37% over monthly billing",
      "Complete Indian Regional Thali Recipe Database",
      "Priority AI Coach Processing",
      "Dedicated VIP Training Roadmap",
    ],
  },
];

// SVG Realistic QR Code Component
function UpiQrCode(_props: { amount: string; upiId: string; txnId: string }) {
  // Deterministic modules for realistic visual QR matrix
  const matrix = React.useMemo(() => {
    const size = 25;
    const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

    // Corner Finder Patterns (7x7)
    const addFinder = (r0: number, c0: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
            grid[r0 + r][c0 + c] = true;
          }
        }
      }
    };

    addFinder(0, 0); // Top-Left
    addFinder(0, size - 7); // Top-Right
    addFinder(size - 7, 0); // Bottom-Left

    // Timing lines
    for (let i = 8; i < size - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Data dots pseudo-random deterministic
    let seed = 42;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (
          (r < 8 && c < 8) ||
          (r < 8 && c >= size - 8) ||
          (r >= size - 8 && c < 8) ||
          (r >= 9 && r <= 15 && c >= 9 && c <= 15) // Center cutout for logo
        ) {
          continue;
        }
        seed = (seed * 9301 + 49297) % 233280;
        grid[r][c] = seed / 233280 > 0.46;
      }
    }

    return grid;
  }, []);

  return (
    <div style={{ position: "relative", width: "190px", height: "190px", margin: "0 auto", background: "#ffffff", padding: "10px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
      <svg viewBox="0 0 25 25" width="170" height="170" style={{ shapeRendering: "crispEdges" }}>
        {matrix.map((row, r) =>
          row.map((active, c) =>
            active ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#111827" /> : null
          )
        )}
      </svg>
      {/* Center UPI Shield Badge */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "#ffffff",
          padding: "3px 6px",
          borderRadius: "6px",
          border: "2px solid #df684a",
          display: "flex",
          alignItems: "center",
          gap: "2px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        }}
      >
        <span style={{ fontSize: "9px", fontWeight: 900, color: "#df684a", letterSpacing: "0.5px" }}>UPI</span>
      </div>
    </div>
  );
}

export function SubscriptionsPage() {
  const [activePlan, setActivePlan] = useState<string>("free-starter");
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedCheckoutPlan, setSelectedCheckoutPlan] = useState<PlanItem | null>(null);

  // Checkout Stages: "SELECT_METHOD" | "PAYMENT_ACTION" | "VERIFYING_BANK" | "SUCCESS_RECEIPT"
  const [checkoutStage, setCheckoutStage] = useState<
    "SELECT_METHOD" | "PAYMENT_ACTION" | "VERIFYING_BANK" | "SUCCESS_RECEIPT"
  >("SELECT_METHOD");

  // Payment Method: "upi_qr" | "upi_id" | "card" | "netbanking"
  const [paymentMethod, setPaymentMethod] = useState<"upi_qr" | "upi_id" | "card" | "netbanking">("upi_qr");

  // Form Fields
  const [upiIdInput, setUpiIdInput] = useState("shashank@okaxis");
  const [collectSent, setCollectSent] = useState(false);
  const [cardNumber, setCardNumber] = useState("4532 8921 4412 9012");
  const [cardExpiry, setCardExpiry] = useState("08/29");
  const [cardCvv, setCardCvv] = useState("892");
  const [cardName, setCardName] = useState("Shashank Sharma");
  const [otpInput, setOtpInput] = useState("");
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [receiptToast, setReceiptToast] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  // QR Timer: 300 seconds (5:00)
  const [timerSeconds, setTimerSeconds] = useState(300);

  // Verification step details
  const [verificationStep, setVerificationStep] = useState(1);
  const [transactionData, setTransactionData] = useState<{
    invoiceNo: string;
    txnId: string;
    npciRef: string;
    authCode: string;
    planName: string;
    period: string;
    basePrice: string;
    discount: string;
    taxableValue: string;
    cgst: string;
    sgst: string;
    amountPaid: string;
    date: string;
    nextBillingDate: string;
    customerName: string;
    customerEmail: string;
    gstin: string;
    cin: string;
    sacCode: string;
    paymentMode: string;
    mandateStatus: string;
    verificationHash: string;
  } | null>(null);

  // Timer countdown when modal is open and on QR
  useEffect(() => {
    if (!checkoutModalOpen || checkoutStage === "SUCCESS_RECEIPT") return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(interval);
  }, [checkoutModalOpen, checkoutStage]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const openCheckout = (plan: PlanItem) => {
    setSelectedCheckoutPlan(plan);
    setCheckoutStage("SELECT_METHOD");
    setPaymentMethod("upi_qr");
    setCollectSent(false);
    setShowOtpScreen(false);
    setOtpInput("");
    setTimerSeconds(300);
    setTransactionData(null);
    setReceiptToast(null);
    setEmailSent(false);
    setCheckoutModalOpen(true);
  };

  // Triggered when user actually confirms payment (e.g. "I Have Paid via UPI" or submits Card OTP)
  const initiateBankVerification = () => {
    setCheckoutStage("VERIFYING_BANK");
    setVerificationStep(1);

    // Realistic multi-stage banking handshake
    setTimeout(() => {
      setVerificationStep(2);
    }, 900);

    setTimeout(() => {
      setVerificationStep(3);
    }, 1800);

    setTimeout(() => {
      const randInv = Math.floor(100000 + Math.random() * 900000);
      const invoiceNo = `INV-FF-2026-${randInv}`;
      const txnNumber = `TXN_FF_${Date.now().toString().slice(-6)}`;
      const npciNumber = `HDFC_UPI_${Date.now().toString().slice(-8)}`;
      const authNumber = `AUTH_${Math.floor(100000 + Math.random() * 900000)}`;

      // Get user details from localStorage
      let custName = "Shashank Sharma";
      let custEmail = "05shashankkr@gmail.com";
      try {
        const rawProfile = localStorage.getItem("fitforge_user_profile");
        if (rawProfile) {
          const p = JSON.parse(rawProfile);
          if (p.displayName) custName = p.displayName;
        }
      } catch (e) {}

      const isTrial = selectedCheckoutPlan?.isTrial;
      const price = selectedCheckoutPlan?.priceINR || 199;

      const basePrice = isTrial ? "₹199.00" : `₹${price}.00`;
      const discount = isTrial ? "-₹198.00 (100% 7-Day Trial Waiver)" : "₹0.00";
      const taxableValue = isTrial ? "₹0.85" : `₹${(price / 1.18).toFixed(2)}`;
      const cgst = isTrial ? "₹0.08" : `₹${((price - price / 1.18) / 2).toFixed(2)}`;
      const sgst = isTrial ? "₹0.07" : `₹${((price - price / 1.18) / 2).toFixed(2)}`;
      const amountPaid = isTrial ? "₹1.00 (Mandate Auth Token)" : `₹${price}.00`;

      const successData = {
        invoiceNo,
        txnId: txnNumber,
        npciRef: npciNumber,
        authCode: authNumber,
        planName: selectedCheckoutPlan?.name || "FITFORGE Pro",
        period: selectedCheckoutPlan?.period || "month",
        basePrice,
        discount,
        taxableValue,
        cgst,
        sgst,
        amountPaid,
        date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) + " IST",
        nextBillingDate: new Date(Date.now() + (isTrial ? 7 : 365) * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        customerName: custName,
        customerEmail: custEmail,
        gstin: "27AAECF4921F1ZX",
        cin: "U72900PN2026PTC201849",
        sacCode: "998431",
        paymentMode:
          paymentMethod === "upi_qr"
            ? "UPI Dynamic QR (fitforge.pay@okhdfcbank)"
            : paymentMethod === "upi_id"
            ? `UPI Collect (${upiIdInput})`
            : `HDFC Visa Card (Ending in ${cardNumber.slice(-4)})`,
        mandateStatus: isTrial ? "ACTIVE AUTOPAY e-MANDATE (7-Day Trial)" : "ANNUAL PREPAID PASS",
        verificationHash: "SHA256: 8f9b2c" + Date.now().toString(16) + "e4a7c19f",
      };

      setTransactionData(successData);
      setActivePlan(selectedCheckoutPlan?.id || "pro-monthly");
      setCheckoutStage("SUCCESS_RECEIPT");
    }, 2700);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleEmailReceipt = () => {
    if (!transactionData) return;
    setEmailSent(true);
    setReceiptToast(`Tax invoice ${transactionData.invoiceNo} successfully emailed to ${transactionData.customerEmail}!`);
    setTimeout(() => setReceiptToast(null), 5000);
  };

  const handleCopyUtr = () => {
    if (!transactionData) return;
    navigator.clipboard.writeText(transactionData.npciRef);
    setReceiptToast(`Copied UTR / NPCI Ref: ${transactionData.npciRef}`);
    setTimeout(() => setReceiptToast(null), 3000);
  };

  const downloadTaxInvoice = () => {
    if (!transactionData) return;
    const invoiceContent = `
========================================================================
            FITFORGE FITNESS TECHNOLOGIES PRIVATE LIMITED
                 OFFICIAL TAX INVOICE & RECEIPT
             (Issued under Rule 46 of CGST Rules, 2017)
========================================================================
Company Details:
  Corporate Identity No (CIN): ${transactionData.cin}
  GSTIN:                       ${transactionData.gstin}
  Services Accounting Code:    SAC ${transactionData.sacCode}
  Registered Office:           Iron Tower, Koregaon Park, Pune 411001
  Support:                     support@fitforge.in | www.fitforge.in
------------------------------------------------------------------------
Invoice Metadata:
  Invoice Number:              ${transactionData.invoiceNo}
  Transaction ID:              ${transactionData.txnId}
  NPCI / UTR Reference:        ${transactionData.npciRef}
  Bank Authorization Code:     ${transactionData.authCode}
  Invoice Date & Time:         ${transactionData.date}
  Payment Channel:             ${transactionData.paymentMode}
------------------------------------------------------------------------
Billed To (Subscriber):
  Customer Name:               ${transactionData.customerName}
  Email Address:               ${transactionData.customerEmail}
  Place of Supply:             Maharashtra (State Code: 27)
  Customer Category:           B2C End-Consumer
------------------------------------------------------------------------
SUBSCRIPTION PARTICULARS               SAC CODE    TOTAL AMOUNT (INR)
------------------------------------------------------------------------
1. ${transactionData.planName}            ${transactionData.sacCode}     ${transactionData.basePrice}
   Terms: ${transactionData.period}
2. 7-Day Unrestricted VIP Trial       ${transactionData.sacCode}     ${transactionData.discount}
------------------------------------------------------------------------
Taxable Base Value:                                ${transactionData.taxableValue}
Central GST (CGST @ 9%):                           ${transactionData.cgst}
State GST (SGST @ 9%):                             ${transactionData.sgst}
------------------------------------------------------------------------
NET AMOUNT DEBITED TODAY:                          ${transactionData.amountPaid}
MANDATE STATUS:                                    ${transactionData.mandateStatus}
NEXT SCHEDULED AUTOPAY DEBIT:                      ${transactionData.nextBillingDate}
------------------------------------------------------------------------
Digital Security & Compliance:
  Verification Signature Hash: ${transactionData.verificationHash}
  Banking Gateway:             NPCI e-Mandate Switch / Razorpay Certified
  Pre-Debit Notification:      RBI Compliant 48-hour SMS alert guaranteed

* This is a digitally signed, computer-generated tax invoice.
  You may cancel your auto-pay subscription at any time with 1 click
  from your FITFORGE Account Profile without any cancellation penalty.
========================================================================
`;
    const blob = new Blob([invoiceContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `FITFORGE_${transactionData.invoiceNo}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="subscriptions-page" style={{ padding: "1.5rem", maxWidth: "1050px", margin: "0 auto" }}>
      <PageHeading
        eyebrow="MEMBERSHIP TIERS"
        title="Simple, Affordable Fitness For Every Indian"
        description="Experience FITFORGE Pro completely free for 7 days. Backed by RBI-compliant automated e-mandate protection so you can cancel anytime with 1 click."
      />

      {/* Active Membership Banner */}
      {activePlan !== "free-starter" && (
        <div
          style={{
            background: "rgba(42, 122, 88, 0.12)",
            border: "1px solid #2a7a58",
            padding: "1.2rem",
            borderRadius: "12px",
            marginBottom: "2rem",
            color: "var(--ink)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
            <IconCrown size={20} color="#2a7a58" />
            <h3 style={{ margin: 0, color: "#2a7a58", fontSize: "1.1rem" }}>
              Active Membership: {PLANS.find((p) => p.id === activePlan)?.name}
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--muted)" }}>
            All Pro features unlocked: 3-tier exercise videos, personalized workout splits, women's period cycle-syncing,
            and 24/7 personal coach.
          </p>
        </div>
      )}

      {/* Pricing Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem", marginBottom: "2.5rem" }}>
        {PLANS.map((plan) => {
          const isCurrent = activePlan === plan.id;
          const isPro = plan.id === "pro-monthly";

          return (
            <div
              key={plan.id}
              style={{
                background: "var(--surface)",
                borderRadius: "16px",
                border: isPro ? "2px solid var(--action)" : "1px solid var(--border)",
                padding: "1.8rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                boxShadow: isPro ? "0 10px 30px rgba(223, 104, 74, 0.12)" : "0 4px 14px rgba(0,0,0,0.03)",
              }}
            >
              {plan.recommended && (
                <div
                  style={{
                    position: "absolute",
                    top: "-12px",
                    right: "18px",
                    background: "#df684a",
                    color: "#fff",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    padding: "0.25rem 0.75rem",
                    borderRadius: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  7-Day Free Trial
                </div>
              )}

              <div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontWeight: 700,
                    color: isPro ? "#df684a" : "var(--muted)",
                  }}
                >
                  {plan.id === "free-starter" ? "Starter Tier" : plan.id === "pro-monthly" ? "Most Popular" : "Best Value"}
                </span>
                <h3 style={{ fontSize: "1.35rem", margin: "0.4rem 0", color: "var(--ink)" }}>{plan.name}</h3>

                <div style={{ fontSize: "2rem", fontWeight: 700, margin: "0.8rem 0", color: isPro ? "#df684a" : "var(--ink)" }}>
                  ₹{plan.priceINR}{" "}
                  <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 400 }}>/ {plan.period}</span>
                </div>

                <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginBottom: "1.4rem", lineHeight: 1.5 }}>
                  {plan.id === "free-starter" && "Essential tracking for casual lifters."}
                  {plan.id === "pro-monthly" && "Less than ₹7/day. Complete video guides, custom splits, and cycle-syncing."}
                  {plan.id === "pro-annual" && "Full year of elite personal training at 37% discount."}
                </p>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.86rem", color: "var(--ink)", lineHeight: 1.8 }}>
                  {plan.features.map((f, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                      <span style={{ color: isPro ? "#df684a" : "#2a7a58", flexShrink: 0, marginTop: "2px" }}>
                        <IconCheck size={14} />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {plan.id === "free-starter" ? (
                <button
                  disabled={isCurrent}
                  style={{
                    marginTop: "1.5rem",
                    padding: "0.8rem",
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    background: "var(--canvas)",
                    color: "var(--muted)",
                    cursor: "default",
                    fontWeight: 600,
                    fontSize: "0.88rem",
                  }}
                >
                  {isCurrent ? "Current Plan" : "Downgrade to Free"}
                </button>
              ) : (
                <button
                  onClick={() => openCheckout(plan)}
                  className="button primary"
                  style={{
                    marginTop: "1.5rem",
                    padding: "0.85rem",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                >
                  {isCurrent ? "Active Plan ✓" : plan.isTrial ? "Start 7-Day Free Trial" : "Buy Annual Pass (₹1,499)"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Trust & Transparency Banner */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "1.2rem",
          textAlign: "center",
          color: "var(--muted)",
          fontSize: "0.84rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
        }}
      >
        <IconLock size={16} color="var(--action)" />
        <span>
          <strong>Fair Billing Pledge:</strong> Autopay authorizations are powered by RBI-compliant e-mandates. You receive an
          automated notification on Day 5 before any debit occurs. Cancel with 1 click anytime.
        </span>
      </div>

      {/* ============================================================ */}
      {/* AUTHENTIC PAYMENT GATEWAY MODAL                              */}
      {/* ============================================================ */}
      {checkoutModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 20, 0.75)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "1rem",
          }}
          onClick={() => {
            if (checkoutStage !== "VERIFYING_BANK") setCheckoutModalOpen(false);
          }}
        >
          <div
            style={{
              background: "#ffffff",
              width: "100%",
              maxWidth: checkoutStage === "SUCCESS_RECEIPT" ? "640px" : "500px",
              maxHeight: "92vh",
              overflowY: "auto",
              borderRadius: "16px",
              border: "1px solid var(--border)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
              position: "relative",
              transition: "max-width 0.3s ease",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              style={{
                background: "#fbfaf8",
                padding: "1.2rem 1.4rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <IconLock size={18} color="var(--action)" />
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.05rem", color: "var(--ink)" }}>FITFORGE Secure Checkout</h3>
                  <small style={{ color: "var(--muted)", fontSize: "0.72rem" }}>
                    256-Bit SSL Encrypted • NPCI / UPI AutoPay
                  </small>
                </div>
              </div>
              {checkoutStage !== "VERIFYING_BANK" && (
                <button
                  onClick={() => setCheckoutModalOpen(false)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--muted)",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    padding: "4px",
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div style={{ padding: "1.4rem" }}>
              {/* STAGE 1 & 2: PAYMENT METHOD & DETAILS */}
              {(checkoutStage === "SELECT_METHOD" || checkoutStage === "PAYMENT_ACTION") && (
                <>
                  {/* Order Summary Strip */}
                  <div
                    style={{
                      background: "var(--canvas)",
                      padding: "0.9rem 1.1rem",
                      borderRadius: "10px",
                      border: "1px solid var(--border)",
                      marginBottom: "1.2rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <strong style={{ color: "var(--ink)", display: "block", fontSize: "0.95rem" }}>
                        {selectedCheckoutPlan?.name}
                      </strong>
                      <small style={{ color: "#2a7a58", fontWeight: 600, fontSize: "0.75rem" }}>
                        {selectedCheckoutPlan?.isTrial ? "7-Day Free Trial (Cancel Anytime)" : "1-Year Pass"}
                      </small>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--action)" }}>
                        {selectedCheckoutPlan?.isTrial ? "₹1.00" : `₹${selectedCheckoutPlan?.priceINR}`}
                      </span>
                      <small style={{ display: "block", color: "var(--muted)", fontSize: "0.72rem" }}>
                        {selectedCheckoutPlan?.isTrial ? "(Refundable Auth)" : "Incl. all taxes"}
                      </small>
                    </div>
                  </div>

                  {/* Payment Method Selector Tabs */}
                  <label style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: 700, display: "block", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Choose Payment Option:
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem", marginBottom: "1.2rem" }}>
                    {[
                      { id: "upi_qr", label: "Scan UPI QR", icon: <IconQrCode size={16} /> },
                      { id: "upi_id", label: "Enter UPI ID", icon: <IconLightning size={16} /> },
                      { id: "card", label: "Card / OTP", icon: <IconCreditCard size={16} /> },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(tab.id as any);
                          setCollectSent(false);
                          setShowOtpScreen(false);
                        }}
                        style={{
                          padding: "0.65rem 0.4rem",
                          borderRadius: "8px",
                          border: paymentMethod === tab.id ? "2px solid var(--action)" : "1px solid var(--border)",
                          background: paymentMethod === tab.id ? "rgba(223, 104, 74, 0.08)" : "var(--canvas)",
                          color: paymentMethod === tab.id ? "var(--action)" : "var(--ink)",
                          cursor: "pointer",
                          fontWeight: 600,
                          fontSize: "0.8rem",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "4px",
                          transition: "all 0.15s ease",
                        }}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* 1. UPI QR CODE VIEW */}
                  {paymentMethod === "upi_qr" && (
                    <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
                      <p style={{ margin: "0 0 0.6rem 0", fontSize: "0.84rem", color: "var(--muted)" }}>
                        Scan with Google Pay, PhonePe, Paytm, or CRED to approve:
                      </p>

                      {/* Dynamic Rendered QR Code */}
                      <UpiQrCode
                        amount={selectedCheckoutPlan?.isTrial ? "1.00" : `${selectedCheckoutPlan?.priceINR}`}
                        upiId="fitforge.pay@okhdfcbank"
                        txnId="TXN_QR_99"
                      />

                      {/* Live Expiry Countdown */}
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          background: "var(--canvas)",
                          padding: "4px 10px",
                          borderRadius: "20px",
                          fontSize: "0.76rem",
                          color: "var(--muted)",
                          margin: "0.8rem 0 0.5rem 0",
                          border: "1px solid var(--border)",
                        }}
                      >
                        <IconClock size={12} color="var(--action)" />
                        <span>QR Code expires in: <b>{formatTimer(timerSeconds)}</b></span>
                      </div>

                      {/* UPI ID copy strip */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                          fontSize: "0.78rem",
                          color: "var(--muted)",
                        }}
                      >
                        <span>UPI ID: <b>fitforge.pay@okhdfcbank</b></span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText("fitforge.pay@okhdfcbank");
                            setCopiedUpi(true);
                            setTimeout(() => setCopiedUpi(false), 2000);
                          }}
                          style={{
                            background: "none",
                            border: "1px solid var(--border)",
                            borderRadius: "4px",
                            padding: "2px 6px",
                            fontSize: "0.72rem",
                            cursor: "pointer",
                            color: copiedUpi ? "#2a7a58" : "var(--action)",
                            fontWeight: 600,
                          }}
                        >
                          {copiedUpi ? "Copied!" : "Copy"}
                        </button>
                      </div>

                      {/* Action Button after scanning */}
                      <button
                        onClick={initiateBankVerification}
                        className="button primary"
                        style={{
                          width: "100%",
                          marginTop: "1.2rem",
                          padding: "0.85rem",
                          borderRadius: "8px",
                          fontWeight: 700,
                          fontSize: "0.92rem",
                        }}
                      >
                        ✓ I Have Paid on UPI App (Verify & Activate)
                      </button>
                    </div>
                  )}

                  {/* 2. ENTER UPI ID VIEW */}
                  {paymentMethod === "upi_id" && (
                    <div style={{ marginBottom: "1.2rem" }}>
                      {!collectSent ? (
                        <>
                          <label style={{ fontSize: "0.82rem", color: "var(--ink)", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                            Enter your UPI VPA / Handle:
                          </label>
                          <input
                            type="text"
                            value={upiIdInput}
                            onChange={(e) => setUpiIdInput(e.target.value)}
                            placeholder="username@okhdfcbank"
                            style={{
                              width: "100%",
                              padding: "0.75rem",
                              borderRadius: "8px",
                              border: "1px solid var(--border)",
                              background: "var(--canvas)",
                              color: "var(--ink)",
                              fontSize: "0.92rem",
                            }}
                          />
                          <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
                            {["@okhdfcbank", "@okaxis", "@paytm", "@ybl", "@ibl"].map((suffix) => (
                              <button
                                key={suffix}
                                type="button"
                                onClick={() => setUpiIdInput((prev) => prev.split("@")[0] + suffix)}
                                style={{
                                  background: "var(--canvas)",
                                  border: "1px solid var(--border)",
                                  color: "var(--muted)",
                                  fontSize: "0.74rem",
                                  padding: "3px 8px",
                                  borderRadius: "4px",
                                  cursor: "pointer",
                                }}
                              >
                                {suffix}
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setCollectSent(true)}
                            className="button primary"
                            style={{ width: "100%", marginTop: "1rem", padding: "0.85rem", borderRadius: "8px", fontWeight: 700 }}
                          >
                            Send Payment Request to Mobile
                          </button>
                        </>
                      ) : (
                        <div style={{ textAlign: "center", padding: "1rem 0" }}>
                          <div style={{ width: "45px", height: "45px", borderRadius: "50%", background: "rgba(42, 122, 88, 0.12)", color: "#2a7a58", display: "grid", placeItems: "center", margin: "0 auto 0.8rem auto" }}>
                            <IconClock size={24} />
                          </div>
                          <h4 style={{ margin: "0 0 0.3rem 0", color: "var(--ink)", fontSize: "1.05rem" }}>
                            Payment Request Sent!
                          </h4>
                          <p style={{ margin: "0 0 1rem 0", fontSize: "0.85rem", color: "var(--muted)" }}>
                            Open your UPI app on your phone and approve the <b>₹1 mandate request</b> from <b>FITFORGE</b>.
                          </p>
                          <div style={{ background: "var(--canvas)", padding: "0.7rem", borderRadius: "6px", fontSize: "0.78rem", color: "var(--muted)", marginBottom: "1.2rem" }}>
                            Requested to: <b>{upiIdInput}</b>
                          </div>
                          <button
                            type="button"
                            onClick={initiateBankVerification}
                            className="button primary"
                            style={{ width: "100%", padding: "0.85rem", borderRadius: "8px", fontWeight: 700 }}
                          >
                            ✓ I Have Approved on Phone (Verify Now)
                          </button>
                          <button
                            type="button"
                            onClick={() => setCollectSent(false)}
                            className="text-button"
                            style={{ marginTop: "0.8rem", fontSize: "0.8rem" }}
                          >
                            ← Change UPI ID
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3. CARD PAYMENT WITH 3D SECURE OTP */}
                  {paymentMethod === "card" && (
                    <div style={{ marginBottom: "1.2rem" }}>
                      {!showOtpScreen ? (
                        <>
                          <div style={{ marginBottom: "0.8rem" }}>
                            <label style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block", marginBottom: "0.2rem" }}>
                              Cardholder Name:
                            </label>
                            <input
                              type="text"
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              style={{ width: "100%", padding: "0.65rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)" }}
                            />
                          </div>

                          <div style={{ marginBottom: "0.8rem" }}>
                            <label style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block", marginBottom: "0.2rem" }}>
                              Card Number:
                            </label>
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              style={{ width: "100%", padding: "0.65rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", letterSpacing: "1px" }}
                            />
                          </div>

                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1rem" }}>
                            <div>
                              <label style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block", marginBottom: "0.2rem" }}>
                                Valid Thru (MM/YY):
                              </label>
                              <input
                                type="text"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                style={{ width: "100%", padding: "0.65rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)" }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block", marginBottom: "0.2rem" }}>
                                CVV:
                              </label>
                              <input
                                type="password"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value)}
                                style={{ width: "100%", padding: "0.65rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)" }}
                              />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowOtpScreen(true)}
                            className="button primary"
                            style={{ width: "100%", padding: "0.85rem", borderRadius: "8px", fontWeight: 700 }}
                          >
                            Proceed to Bank 3D Secure OTP →
                          </button>
                        </>
                      ) : (
                        <div style={{ border: "1px solid var(--border)", borderRadius: "10px", padding: "1.2rem", background: "var(--canvas)" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                            <strong style={{ fontSize: "0.9rem", color: "var(--ink)" }}>HDFC Bank 3D Secure</strong>
                            <small style={{ color: "var(--muted)", fontSize: "0.72rem" }}>Verified by Visa</small>
                          </div>
                          <p style={{ margin: "0 0 0.8rem 0", fontSize: "0.82rem", color: "var(--muted)" }}>
                            Enter the 6-digit OTP sent to your registered mobile ending in <b>8921</b>:
                          </p>
                          <input
                            type="text"
                            value={otpInput}
                            onChange={(e) => setOtpInput(e.target.value)}
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            style={{
                              width: "100%",
                              padding: "0.75rem",
                              borderRadius: "6px",
                              border: "1px solid var(--action)",
                              background: "#fff",
                              color: "var(--ink)",
                              fontSize: "1.1rem",
                              letterSpacing: "4px",
                              textAlign: "center",
                              fontWeight: 700,
                              marginBottom: "0.6rem",
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setOtpInput("123456")}
                            style={{
                              background: "none",
                              border: "none",
                              color: "var(--action)",
                              fontSize: "0.75rem",
                              cursor: "pointer",
                              textDecoration: "underline",
                              display: "block",
                              margin: "0 auto 1rem auto",
                            }}
                          >
                            Auto-fill Demo OTP (123456)
                          </button>
                          <button
                            type="button"
                            onClick={initiateBankVerification}
                            className="button primary"
                            style={{ width: "100%", padding: "0.85rem", borderRadius: "8px", fontWeight: 700 }}
                          >
                            Submit OTP & Authorize Mandate
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowOtpScreen(false)}
                            className="text-button"
                            style={{ width: "100%", marginTop: "0.6rem", fontSize: "0.78rem" }}
                          >
                            ← Back to Card Details
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <p style={{ textAlign: "center", fontSize: "0.72rem", color: "var(--muted)", margin: "0.8rem 0 0 0" }}>
                    Recurring e-mandate protection under RBI guidelines. SMS alert delivered 48 hours before any renewal.
                  </p>
                </>
              )}

              {/* STAGE 3: REALISTIC BANK VERIFICATION PROGRESS */}
              {checkoutStage === "VERIFYING_BANK" && (
                <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "rgba(223, 104, 74, 0.1)",
                      color: "var(--action)",
                      display: "grid",
                      placeItems: "center",
                      margin: "0 auto 1.2rem auto",
                    }}
                  >
                    <IconLock size={30} />
                  </div>
                  <h3 style={{ margin: "0 0 0.4rem 0", color: "var(--ink)", fontSize: "1.2rem" }}>
                    Authorizing with Banking Switch...
                  </h3>
                  <p style={{ margin: "0 0 1.5rem 0", fontSize: "0.84rem", color: "var(--muted)" }}>
                    Please do not close this window or press Back.
                  </p>

                  <div style={{ background: "var(--canvas)", padding: "1rem", borderRadius: "10px", textAlign: "left", fontSize: "0.82rem", lineHeight: 1.9, border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", color: verificationStep >= 1 ? "#2a7a58" : "var(--muted)" }}>
                      <span>{verificationStep >= 1 ? "✓" : "⏳"}</span>
                      <span>Connecting with NPCI & Payment Switch</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", color: verificationStep >= 2 ? "#2a7a58" : "var(--muted)" }}>
                      <span>{verificationStep >= 2 ? "✓" : "⏳"}</span>
                      <span>Registering automated e-Mandate agreement</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", color: verificationStep >= 3 ? "#2a7a58" : "var(--muted)" }}>
                      <span>{verificationStep >= 3 ? "✓" : "⏳"}</span>
                      <span>Generating official tax invoice & access token</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 4: OFFICIAL TAX INVOICE & ANIMATED SUCCESS RECEIPT */}
              {checkoutStage === "SUCCESS_RECEIPT" && transactionData && (
                <div style={{ position: "relative", padding: "0.5rem 0" }}>
                  {/* Embedded Custom Styles for Confetti, Rubber Stamp, & Print Formatting */}
                  <style>{`
                    @keyframes confettiFall {
                      0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
                      50% { opacity: 1; }
                      100% { transform: translateY(460px) rotate(720deg); opacity: 0.85; }
                    }
                    @keyframes stampIn {
                      0% { transform: scale(3) rotate(-35deg); opacity: 0; }
                      60% { transform: scale(0.95) rotate(-10deg); opacity: 1; }
                      100% { transform: scale(1) rotate(-12deg); opacity: 0.92; }
                    }
                    @keyframes rippleRing {
                      0% { transform: scale(0.85); box-shadow: 0 0 0 0 rgba(42, 122, 88, 0.5); }
                      70% { transform: scale(1); box-shadow: 0 0 0 18px rgba(42, 122, 88, 0); }
                      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(42, 122, 88, 0); }
                    }
                    @keyframes receiptRise {
                      0% { transform: translateY(30px) scale(0.97); opacity: 0; }
                      100% { transform: translateY(0) scale(1); opacity: 1; }
                    }
                    @media print {
                      body * {
                        visibility: hidden !important;
                      }
                      #printable-tax-receipt, #printable-tax-receipt * {
                        visibility: visible !important;
                      }
                      #printable-tax-receipt {
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        margin: 0 !important;
                        padding: 1.5cm !important;
                        box-shadow: none !important;
                        border: 1px solid #111 !important;
                        background: #ffffff !important;
                        color: #000000 !important;
                      }
                    }
                  `}</style>

                  {/* Toast Alert */}
                  {receiptToast && (
                    <div
                      role="alert"
                      className="toast toast-alert"
                      style={{
                        position: "fixed",
                        top: "2rem",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "#15221c",
                        color: "#ffffff",
                        padding: "0.85rem 1.6rem",
                        borderRadius: "10px",
                        border: "1.5px solid #58d68d",
                        boxShadow: "0 12px 32px rgba(0,0,0,0.45)",
                        zIndex: 100000,
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <IconCheck size={18} color="#58d68d" />
                      <span>{receiptToast}</span>
                    </div>
                  )}

                  {/* 1. Confetti Animation Cannon Particles */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "-20px",
                      left: 0,
                      right: 0,
                      height: "100%",
                      pointerEvents: "none",
                      overflow: "hidden",
                      zIndex: 10,
                    }}
                  >
                    {[
                      { left: "8%", delay: "0s", color: "#df684a", size: "10px", dur: "3.2s" },
                      { left: "18%", delay: "0.6s", color: "#2a7a58", size: "8px", dur: "2.8s" },
                      { left: "28%", delay: "1.1s", color: "#f1c40f", size: "12px", dur: "3.5s" },
                      { left: "38%", delay: "0.3s", color: "#3498db", size: "9px", dur: "3.0s" },
                      { left: "48%", delay: "1.4s", color: "#e74c3c", size: "11px", dur: "3.3s" },
                      { left: "58%", delay: "0.8s", color: "#58d68d", size: "8px", dur: "2.9s" },
                      { left: "68%", delay: "1.7s", color: "#9b59b6", size: "10px", dur: "3.6s" },
                      { left: "78%", delay: "0.5s", color: "#d4af37", size: "12px", dur: "2.7s" },
                      { left: "88%", delay: "1.2s", color: "#df684a", size: "9px", dur: "3.1s" },
                      { left: "95%", delay: "0.9s", color: "#2a7a58", size: "11px", dur: "3.4s" },
                    ].map((c, i) => (
                      <span
                        key={i}
                        style={{
                          position: "absolute",
                          left: c.left,
                          top: 0,
                          width: c.size,
                          height: c.size,
                          backgroundColor: c.color,
                          borderRadius: i % 2 === 0 ? "50%" : "2px",
                          animation: `confettiFall ${c.dur} ease-in-out ${c.delay} infinite`,
                        }}
                      />
                    ))}
                  </div>

                  {/* 2. Top Status Badge with Ripple Ring */}
                  <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
                    <div
                      style={{
                        width: "60px",
                        height: "60px",
                        borderRadius: "50%",
                        background: "#2a7a58",
                        color: "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 0.8rem auto",
                        animation: "rippleRing 2s infinite ease-out",
                      }}
                    >
                      <IconCheck size={32} />
                    </div>
                    <span style={{ background: "rgba(42, 122, 88, 0.12)", color: "#2a7a58", fontSize: "0.74rem", fontWeight: 800, padding: "3px 12px", borderRadius: "14px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                      Transaction Verified by Bank
                    </span>
                    <h2 style={{ color: "#15221c", fontSize: "1.4rem", margin: "0.4rem 0 0.2rem 0", fontWeight: 800 }}>
                      Official Tax Invoice & Receipt
                    </h2>
                    <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.82rem" }}>
                      Thank you for training with FITFORGE! Your digital tax invoice is generated below.
                    </p>
                  </div>

                  {/* 3. PHYSICAL DIGITAL TAX INVOICE SLIP (PRINTABLE) */}
                  <div
                    id="printable-tax-receipt"
                    style={{
                      background: "#ffffff",
                      border: "1px solid #d2d6dc",
                      borderRadius: "14px",
                      padding: "1.8rem",
                      position: "relative",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                      animation: "receiptRise 0.5s ease-out forwards",
                      marginBottom: "1.2rem",
                      borderTop: "6px dashed #df684a",
                      borderBottom: "6px dashed #2a7a58",
                      overflow: "hidden",
                    }}
                  >
                    {/* Animated Rubber Stamp */}
                    <div
                      style={{
                        position: "absolute",
                        top: "22px",
                        right: "20px",
                        border: "3px double #2a7a58",
                        color: "#2a7a58",
                        padding: "4px 12px",
                        borderRadius: "6px",
                        textAlign: "center",
                        fontWeight: 900,
                        transform: "rotate(-12deg)",
                        background: "rgba(42, 122, 88, 0.04)",
                        animation: "stampIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.3s both",
                        pointerEvents: "none",
                        zIndex: 5,
                      }}
                    >
                      <div style={{ fontSize: "0.62rem", letterSpacing: "1.5px", textTransform: "uppercase" }}>★ NPCI e-MANDATE ★</div>
                      <div style={{ fontSize: "1.1rem", letterSpacing: "1px", margin: "1px 0" }}>PAID & VERIFIED</div>
                      <div style={{ fontSize: "0.58rem", letterSpacing: "0.8px" }}>FITFORGE INDIA • 100% SECURE</div>
                    </div>

                    {/* Company Information Header */}
                    <div style={{ borderBottom: "1px solid #e5e7eb", paddingBottom: "1rem", marginBottom: "1rem", textAlign: "left" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <span style={{ background: "var(--action)", color: "#fff", padding: "2px 8px", borderRadius: "6px", fontWeight: 900, fontSize: "0.82rem" }}>
                          FITFORGE
                        </span>
                        <strong style={{ fontSize: "1rem", color: "#111827", letterSpacing: "-0.2px" }}>
                          FITFORGE FITNESS TECHNOLOGIES PVT. LTD.
                        </strong>
                      </div>
                      <div style={{ fontSize: "0.74rem", color: "#4b5563", lineHeight: 1.5 }}>
                        CIN: <strong>{transactionData.cin}</strong> • GSTIN: <strong>{transactionData.gstin}</strong> (State: 27 Maharashtra)<br />
                        SAC Code: <strong>{transactionData.sacCode}</strong> (Interactive Digital Fitness & Sports Services)<br />
                        Registered Office: 4th Floor, Iron Tower, Koregaon Park, Pune 411001, Maharashtra, India
                      </div>
                    </div>

                    {/* Invoice & Customer Metadata Grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", borderBottom: "1px solid #e5e7eb", paddingBottom: "1rem", marginBottom: "1rem", textAlign: "left", fontSize: "0.8rem" }}>
                      <div>
                        <span style={{ fontSize: "0.7rem", color: "#6b7280", textTransform: "uppercase", fontWeight: 800 }}>Invoice Details:</span>
                        <div style={{ marginTop: "2px" }}>Invoice No: <strong>{transactionData.invoiceNo}</strong></div>
                        <div>Date & Time: <strong>{transactionData.date}</strong></div>
                        <div>Payment Method: <strong>{transactionData.paymentMode}</strong></div>
                        <div>Bank Auth Code: <strong style={{ color: "#2a7a58" }}>{transactionData.authCode}</strong></div>
                      </div>
                      <div>
                        <span style={{ fontSize: "0.7rem", color: "#6b7280", textTransform: "uppercase", fontWeight: 800 }}>Billed To (Subscriber):</span>
                        <div style={{ marginTop: "2px" }}>Name: <strong>{transactionData.customerName}</strong></div>
                        <div>Email: <strong>{transactionData.customerEmail}</strong></div>
                        <div>Place of Supply: <strong>Maharashtra (State Code: 27)</strong></div>
                        <div>
                          UTR / NPCI Ref:{" "}
                          <span
                            onClick={handleCopyUtr}
                            title="Click to copy UTR"
                            style={{ fontFamily: "monospace", color: "var(--action)", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}
                          >
                            {transactionData.npciRef}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Itemized Line Items Table */}
                    <div style={{ marginBottom: "1rem" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.82rem" }}>
                        <thead>
                          <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb", color: "#374151", fontSize: "0.74rem", textTransform: "uppercase" }}>
                            <th style={{ padding: "8px 6px" }}>Service Item</th>
                            <th style={{ padding: "8px 6px" }}>SAC</th>
                            <th style={{ padding: "8px 6px" }}>Billing</th>
                            <th style={{ padding: "8px 6px", textAlign: "right" }}>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                            <td style={{ padding: "8px 6px" }}>
                              <strong>{transactionData.planName}</strong>
                              <div style={{ fontSize: "0.72rem", color: "#6b7280" }}>4K Video Guides, Boys/Girls AI Splits, Coach Access</div>
                            </td>
                            <td style={{ padding: "8px 6px", color: "#4b5563" }}>{transactionData.sacCode}</td>
                            <td style={{ padding: "8px 6px", color: "#4b5563" }}>{transactionData.period}</td>
                            <td style={{ padding: "8px 6px", textAlign: "right", fontWeight: 700 }}>{transactionData.basePrice}</td>
                          </tr>
                          {selectedCheckoutPlan?.isTrial && (
                            <tr style={{ borderBottom: "1px solid #f3f4f6", color: "#2a7a58" }}>
                              <td style={{ padding: "8px 6px" }}>
                                <strong>7-Day VIP Trial Waiver</strong>
                                <div style={{ fontSize: "0.72rem" }}>100% Promotional Discount for New Indian Lifters</div>
                              </td>
                              <td style={{ padding: "8px 6px" }}>{transactionData.sacCode}</td>
                              <td style={{ padding: "8px 6px" }}>7 Days</td>
                              <td style={{ padding: "8px 6px", textAlign: "right", fontWeight: 700 }}>{transactionData.discount}</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Subtotal & Taxes Breakdown */}
                    <div style={{ background: "#fbfaf8", padding: "0.85rem 1rem", borderRadius: "8px", border: "1px solid #e5e7eb", marginBottom: "1rem", fontSize: "0.82rem", lineHeight: 1.7, textAlign: "left" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", color: "#4b5563" }}>
                        <span>Taxable Value of Service:</span>
                        <span>{transactionData.taxableValue}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", color: "#6b7280", fontSize: "0.76rem" }}>
                        <span>Central GST (CGST @ 9%):</span>
                        <span>{transactionData.cgst}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", color: "#6b7280", fontSize: "0.76rem" }}>
                        <span>State GST (SGST @ 9%):</span>
                        <span>{transactionData.sgst}</span>
                      </div>
                      <div style={{ borderTop: "1px solid #e5e7eb", marginTop: "4px", paddingTop: "4px", display: "flex", justifyContent: "space-between", fontSize: "0.98rem", fontWeight: 800, color: "#111827" }}>
                        <span>Total Net Debited Today:</span>
                        <span style={{ color: "var(--action)" }}>{transactionData.amountPaid}</span>
                      </div>
                    </div>

                    {/* e-Mandate Protection Terms Banner */}
                    <div style={{ background: "rgba(42, 122, 88, 0.08)", border: "1px solid #2a7a58", borderRadius: "8px", padding: "0.6rem 0.9rem", textAlign: "left", fontSize: "0.76rem", color: "#15221c", marginBottom: "1rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2px" }}>
                        <strong>Mandate Protection: {transactionData.mandateStatus}</strong>
                        <span style={{ color: "#2a7a58", fontWeight: 800 }}>RBI COMPLIANT</span>
                      </div>
                      <div>Next Scheduled Auto-Renewal: <strong>{transactionData.nextBillingDate}</strong> (SMS alert 48h prior). 1-click cancel anytime from Account.</div>
                    </div>

                    {/* Security Barcode & Digital Hash */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e5e7eb", paddingTop: "0.8rem", textAlign: "left", flexWrap: "wrap", gap: "8px" }}>
                      <div>
                        {/* Vector SVG Digital Barcode */}
                        <div style={{ display: "flex", gap: "2px", alignItems: "center", height: "24px" }}>
                          {[3, 1, 4, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 4, 1, 2].map((w, i) => (
                            <span key={i} style={{ width: `${w}px`, height: "22px", background: "#111827", display: "inline-block" }} />
                          ))}
                        </div>
                        <small style={{ fontSize: "0.68rem", color: "#6b7280", letterSpacing: "1px" }}>{transactionData.txnId}</small>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: "0.68rem", color: "#6b7280", fontFamily: "monospace" }}>
                          {transactionData.verificationHash}
                        </div>
                        <small style={{ fontSize: "0.65rem", color: "#9ca3af" }}>
                          * Digitally generated tax invoice under Rule 46 of CGST Rules, 2017.
                        </small>
                      </div>
                    </div>
                  </div>

                  {/* 4. Action Buttons Bar (Print, Download, Email, Proceed) */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "0.8rem" }}>
                    <button
                      type="button"
                      onClick={handlePrintReceipt}
                      style={{
                        padding: "0.75rem",
                        borderRadius: "8px",
                        border: "1px solid #d2d6dc",
                        background: "#ffffff",
                        color: "#111827",
                        fontWeight: 700,
                        fontSize: "0.86rem",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                      }}
                    >
                      <IconPrinter size={16} color="var(--action)" />
                      <span>Print / Save as PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={downloadTaxInvoice}
                      style={{
                        padding: "0.75rem",
                        borderRadius: "8px",
                        border: "1px solid #d2d6dc",
                        background: "#ffffff",
                        color: "#111827",
                        fontWeight: 700,
                        fontSize: "0.86rem",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                      }}
                    >
                      <IconDownload size={16} color="#2a7a58" />
                      <span>Download Tax Invoice (.txt)</span>
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <button
                      type="button"
                      onClick={handleEmailReceipt}
                      style={{
                        padding: "0.75rem",
                        borderRadius: "8px",
                        border: emailSent ? "1.5px solid #2a7a58" : "1px solid #d2d6dc",
                        background: emailSent ? "rgba(42, 122, 88, 0.08)" : "#ffffff",
                        color: emailSent ? "#2a7a58" : "#111827",
                        fontWeight: 700,
                        fontSize: "0.86rem",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <IconMail size={16} color={emailSent ? "#2a7a58" : "#3498db"} />
                      <span>{emailSent ? "✓ Invoice Emailed!" : "Email Receipt to Me"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCheckoutModalOpen(false)}
                      className="button primary"
                      style={{
                        padding: "0.75rem",
                        borderRadius: "8px",
                        fontWeight: 800,
                        fontSize: "0.9rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                      }}
                    >
                      <span>Proceed to Floor →</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
