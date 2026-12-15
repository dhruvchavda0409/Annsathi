import React, { useEffect, useRef } from "react";
import ModulePage from "../../components/ModulePage";
import PhoneRow from "../../components/PhoneRow";

const G = "/images/gallery/";

/* CUSTOM ICONS */
const paths = {
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4h-3" />
    </>
  ),

  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </>
  ),

  cart: (
    <>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </>
  ),

  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),

  pin: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),

  bell: (
    <>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </>
  ),

  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),

  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h4" />
    </>
  ),

  download: (
    <path d="M12 3v12M7 11l5 5 5-5M4 21h16" />
  ),
};

/* ICON COMPONENT */
const Ico = ({ name }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="#f97316"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths[name]}
  </svg>
);

/* CUSTOMER ACTIONS */
const actions = [
  {
    icon: <Ico name="qr" />,
    title: "Scan QR & get started",
    text: "Scan the table QR. A verified page shows the restaurant and your table, and you just enter your name. No app download needed."
  },
  {
    icon: <Ico name="search" />,
    title: "Search & filter dishes",
    text: "Browse by category, search by name or show veg dishes only. Every dish comes with a photo and a price."
  },
  {
    icon: <Ico name="cart" />,
    title: "Cart, notes & place order",
    text: "Change quantities, write a note for each dish like less spicy or no onion, add special instructions and place the order in one tap."
  },
  {
    icon: <Ico name="pin" />,
    title: "Track order live",
    text: "Follow Placed, Accepted, Cooking, Ready and Served, with the status of every dish. Live sync keeps it up to date."
  },
  {
    icon: <Ico name="bell" />,
    title: "Call waiter",
    text: "Need water, extra items or help? Tap the bell and the waiter is alerted right away."
  },
  {
    icon: <Ico name="receipt" />,
    title: "Request the final bill",
    text: "Ask for the final bill from the Orders screen. An official invoice is issued with taxes and discounts applied."
  },
  {
    icon: <Ico name="card" />,
    title: "Pay by UPI or cash",
    text: "Choose UPI / QR Code or Cash at Counter, and see the grand total and the amount due before paying."
  },
  {
    icon: <Ico name="download" />,
    title: "Download the PDF receipt",
    text: "Once the bill is settled, download the official PDF receipt with every dish, the total and the amount paid."
  },
];

/* CUSTOMER JOURNEY */
const journey = [
  { title: "Scan", text: "Guest scans the table QR code." },
  { title: "Browse", text: "Menu opens with photos and prices." },
  { title: "Order", text: "Adds dishes and places the order." },
  { title: "Track", text: "Watches the order status live." },
  { title: "Pay", text: "Gets the invoice and pays by UPI or cash." },
  { title: "Receipt", text: "Downloads the PDF receipt." },
];

/* CUSTOMER BENEFITS */
const benefits = [
  "No waiting to catch the waiter's attention",
  "Fewer mistakes, because the guest enters the order",
  "Clear prices and bill, no surprises",
  "Faster table turnover for the restaurant",
];

/* CUSTOMER SCREENSHOTS */
const shots = [
  {
    src: G + "customer-welcome.webp",
    alt: "Customer scans the QR and enters a name",
    label: "Scan & start"
  },
  {
    src: G + "customer-menu.webp",
    alt: "Customer browses the menu",
    label: "Menu"
  },
  {
    src: G + "customer-cart.webp",
    alt: "Customer reviews the cart",
    label: "Cart"
  },
  {
    src: G + "customer-track-order.webp",
    alt: "Customer tracks the order and asks for the bill",
    label: "Track & bill"
  },
  {
    src: G + "customer-bill.webp",
    alt: "Customer invoice and payment method",
    label: "Invoice & pay"
  },
  {
    src: G + "customer-bill-paid.webp",
    alt: "Customer bill settled",
    label: "Bill settled"
  },
  {
    src: G + "customer-receipt.webp",
    alt: "Customer PDF receipt",
    label: "PDF receipt"
  },
];

/* PHONE SCREEN COMPONENT */
const screen = (
  <PhoneRow
    ratio="1100 / 1595"
    shots={shots}
  />
);

/* MAIN CUSTOMER MODULE */
function CustomerModule() {
  const labelRef = useRef(null);

  /* Remove the extra outer pill that ModulePage draws around the label */
  useEffect(() => {
    let el = labelRef.current ? labelRef.current.parentElement : null;
    for (let i = 0; el && i < 4; i++, el = el.parentElement) {
      const cs = window.getComputedStyle(el);
      const radius = parseFloat(cs.borderTopLeftRadius) || 0;
      const hasBorder = parseFloat(cs.borderTopWidth) > 0;
      const hasShadow = cs.boxShadow !== "none";
      if (radius >= 16 && (hasBorder || hasShadow)) {
        el.style.setProperty("background", "transparent", "important");
        el.style.setProperty("border", "none", "important");
        el.style.setProperty("box-shadow", "none", "important");
        el.style.setProperty("backdrop-filter", "none", "important");
        el.style.setProperty("padding", "0", "important");
        break;
      }
    }
  }, []);

  return (
    <ModulePage
      label={
        <>
        <span
          ref={labelRef}
          style={{
            display: "inline-block",
            padding: "14px 32px",
            borderRadius: "999px",
            border: "1px solid #f97316",
            background: "#fff1e8",
            color: "#ea580c",
            fontWeight: 800,
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            boxShadow: "0 8px 20px rgba(249, 115, 22, 0.22)",
          }}
        >
          CUSTOMER MODULE
        </span>
        </>
      }

      title={
        <>
          What a <span>customer</span> can do
        </>
      }

      intro="Guests order, track and get their bill from their own phone, with no app to install and no waiting for anyone."

      actionsTitle="Everything a guest can do"
      actionsSub="Simple steps, built for any age and any phone."
      actions={actions}

      screen={screen}
      screenType="phones"

      journeyTitle="A customer's journey"
      journeySub="From sitting down to leaving happy, in six steps."
      journey={journey}

      whyTitle="Better for guests, better for the restaurant"
      benefits={benefits}

      ctaTitle="See the customer screen live"
      ctaText="Book a free 15-minute demo and try ordering from a real QR menu."

      backText="See how the customer works together with the waiter, chef, manager and admin."
    />
  );
}

export default CustomerModule;
