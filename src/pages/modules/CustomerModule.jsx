import React from "react";
import ModulePage from "../../components/ModulePage";
import PhoneRow from "../../components/PhoneRow";
import Ico from "../../components/Ico";

const G = "/images/gallery/";

const actions = [
  { icon: <Ico name="qr" />, title: "Scan QR & get started", text: "Scan the table QR. A verified page shows the restaurant and your table, and you just enter your name. No app download needed." },
  { icon: <Ico name="search" />, title: "Search & filter dishes", text: "Browse by category, search by name or show veg dishes only. Every dish comes with a photo and a price." },
  { icon: <Ico name="cart" />, title: "Cart, notes & place order", text: "Change quantities, write a note for each dish like less spicy or no onion, add special instructions and place the order in one tap." },
  { icon: <Ico name="pin" />, title: "Track order live", text: "Follow Placed, Accepted, Cooking, Ready and Served, with the status of every dish. Live sync keeps it up to date." },
  { icon: <Ico name="bell" />, title: "Call waiter", text: "Need water, extra items or help? Tap the bell and the waiter is alerted right away." },
  { icon: <Ico name="receipt" />, title: "Request the final bill", text: "Ask for the final bill from the Orders screen. An official invoice is issued with taxes and discounts applied." },
  { icon: <Ico name="card" />, title: "Pay by UPI or cash", text: "Choose UPI / QR Code or Cash at Counter, and see the grand total and the amount due before paying." },
  { icon: <Ico name="download" />, title: "Download the PDF receipt", text: "Once the bill is settled, download the official PDF receipt with every dish, the total and the amount paid." },
];

const journey = [
  { title: "Scan", text: "Guest scans the table QR code." },
  { title: "Browse", text: "Menu opens with photos and prices." },
  { title: "Order", text: "Adds dishes and places the order." },
  { title: "Track", text: "Watches the order status live." },
  { title: "Pay", text: "Gets the invoice and pays by UPI or cash." },
  { title: "Receipt", text: "Downloads the PDF receipt." },
];

const benefits = [
  "No waiting to catch the waiter's attention",
  "Fewer mistakes, because the guest enters the order",
  "Clear prices and bill, no surprises",
  "Faster table turnover for the restaurant",
];

const shots = [
  { src: G + "customer-welcome.webp", alt: "Customer scans the QR and enters a name", label: "Scan & start" },
  { src: G + "customer-menu.webp", alt: "Customer browses the menu", label: "Menu" },
  { src: G + "customer-cart.webp", alt: "Customer reviews the cart", label: "Cart" },
  { src: G + "customer-track-order.webp", alt: "Customer tracks the order and asks for the bill", label: "Track & bill" },
  { src: G + "customer-bill.webp", alt: "Customer invoice and payment method", label: "Invoice & pay" },
  { src: G + "customer-bill-paid.webp", alt: "Customer bill settled", label: "Bill settled" },
  { src: G + "customer-receipt.webp", alt: "Customer PDF receipt", label: "PDF receipt" },
];

const screen = <PhoneRow ratio="1100 / 1595" shots={shots} />;

function CustomerModule() {
  return (
    <ModulePage
      label="CUSTOMER MODULE"
      title={<>What a <span>customer</span> can do</>}
      intro="Guests order, track, pay and get their receipt from their own phone, with no app to install and no waiting for anyone."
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