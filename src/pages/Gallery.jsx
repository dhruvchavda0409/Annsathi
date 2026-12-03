// Owner: Chirag
import React from "react";
import CTA from "../components/CTA";
import "../styles/pages/Gallery.css";

const galleryItems = [
  {
    icon: "📱",
    title: "QR Self Ordering",
    category: "Customer Experience",
    color: "gallery-green",
    // image: "qr-ordering.jpg",   // public/images/ mein photo rakho aur uncomment karo
  },
  {
    icon: "📊",
    title: "Restaurant Dashboard",
    category: "Management",
    color: "gallery-blue",
  },
  {
    icon: "🍳",
    title: "Kitchen Display System",
    category: "Kitchen",
    color: "gallery-orange",
  },
  {
    icon: "🧑‍🍽️",
    title: "Waiter Mobile Panel",
    category: "Floor Operations",
    color: "gallery-purple",
  },
  {
    icon: "🧾",
    title: "POS & GST Billing",
    category: "Billing",
    color: "gallery-pink",
  },
  {
    icon: "🏢",
    title: "Multi-Branch Management",
    category: "Administration",
    color: "gallery-dark",
  },
];

function Gallery() {
  return (
    <>
      <section className="gallery-hero">
        <div className="container">
          <span className="gallery-tag">OUR GALLERY</span>
          <h1>Explore the AnnSathi Experience</h1>
          <p>
            Discover the different areas of AnnSathi's restaurant
            management platform.
          </p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">

          <div className="gallery-heading">
            <h2>Our Platform Gallery</h2>
            <p>
              A look at customer ordering, restaurant operations,
              kitchen management and billing.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <article className="gallery-card" key={index}>

                <div className={`gallery-visual ${item.color}`}>
                  {item.image ? (
                    <img
                      src={`${process.env.PUBLIC_URL}/images/${item.image}`}
                      alt={item.title}
                    />
                  ) : (
                    <span>{item.icon}</span>
                  )}
                </div>

                <div className="gallery-card-content">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>

              </article>
            ))}
          </div>

          <p className="gallery-note">
            These are visual placeholders. Replace them with actual
            AnnSathi screenshots or restaurant photos from the images folder.
          </p>

        </div>
      </section>

      <CTA />
    </>
  );
}

export default Gallery;