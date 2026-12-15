import React from "react";
import ModulePage from "../../components/ModulePage";
import PhoneRow from "../../components/PhoneRow";

const G = "/images/gallery/";

/* Hero label ("CUSTOMER MODULE" vagere): LIVE ORDER JOURNEY jevu look (orange, bold, glow).
   Mouse lai jaso to kai nahi thay. !important che etle bija CSS thi override nahi thay.
   Upar ni position badalvi hoy to top: -14px ni value badlo. */
const labelCss = `
.page-hero .section-label {
  display: inline-block !important;
  position: relative !important;
  top: -14px !important;
  margin-bottom: 6px !important;
  padding: 10px 24px !important;
  border-radius: 999px !important;
  font-size: 17px !important;
  font-weight: 800 !important;
  letter-spacing: 0.6px !important;
  background: #fff1e6 !important;
  color: #ea580c !important;
  border: 1.5px solid #f97316 !important;
  box-shadow: 0 4px 14px rgba(249, 115, 22, 0.28) !important;
  cursor: default !important;
  transform: none !important;
}
`;

/* line icons (replace the emojis) */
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
  download: <path d="M12 3v12M7 11l5 5 5-5M4 21h16" />,
};

const Ico = ({ name }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="#e11d48"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths[name]}
  </svg>
);

const actions = [
  { icon: <Ico name="qr" />, title: "Scan QR & get started", text: "Scan the table QR. A verified page shows the restaurant and your table, and you just enter your name. No app download needed." },
  { icon: <Ico name="search" />, title: "Search & filter dishes", text: "Browse by category, search by name or show veg dishes only. Every dish comes with a photo and a price." },
  { icon: <Ico name="cart" />, title: "Add to cart & add notes", text: "Change quantities, write a note for each dish like less spicy or no onion, and add special instructions for the kitchen." },
  { icon: <Ico name="check" />, title: "Place the order", text: "Send the order in one tap. The restaurant accepts it and the kitchen starts cooking, without waiting for the waiter." },
  { icon: <Ico name="pin" />, title: "Track order live", text: "Follow Placed, Accepted, Cooking, Ready and Served, with the status of every dish. Live sync keeps it up to date." },
  { icon: <Ico name="bell" />, title: "Call waiter", text: "Need water, extra items or help? Tap the bell and the waiter is alerted right away." },
  { icon: <Ico name="receipt" />, title: "Request the final bill", text: "Ask for the final bill from the order screen, or tap Order More to add dishes to the same table." },
  { icon: <Ico name="download" />, title: "Download the PDF receipt", text: "See the itemised invoice with the grand total and download the official PDF receipt after payment." },
];

const journey = [
  { title: "Scan", text: "Guest scans the table QR code." },
  { title: "Browse", text: "Menu opens with photos and prices." },
  { title: "Order", text: "Adds dishes and places the order." },
  { title: "Track", text: "Watches the order status live." },
  { title: "Bill", text: "Requests the final bill from the phone." },
  { title: "Receipt", text: "Downloads the PDF receipt." },
];

const benefits = [
  "No waiting to catch the waiter's attention",
  "Fewer mistakes, because the guest enters the order",
  "Clear prices and bill, no surprises",
  "Faster table turnover for the restaurant",
];

const shots = [
  { src: G + "customer-login.webp", alt: "Customer scans the QR and enters a name", label: "Scan & start" },
  { src: G + "customer-menu.webp", alt: "Customer browses the menu", label: "Menu" },
  { src: G + "customer-cart.webp", alt: "Customer reviews the cart", label: "Cart" },
  { src: G + "customer-track-order.webp", alt: "Customer tracks the order", label: "Live tracking" },
  { src: G + "customer-bill.webp", alt: "Customer bill and receipt", label: "Bill & receipt" },
];

const screen = <PhoneRow shots={shots} />;

function CustomerModule() {
  return (
    <>
      <style>{labelCss}</style>
      <ModulePage
        label="CUSTOMER MODULE"
        title={<>What a <span>customer</span> can do</>}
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
    </>
  );
}

export default CustomerModule;
