"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

let heroImages = [
  "/Box1.jpg",
  "/Box2.jpg",
  "/Box3.jpg",
  "/Box4.jpg",
];
let workImages = [
  "/work1.png",
  "/work2.png",
  "/work3.png",
  "/work4.png",

]

let services = [
  "Logo Digitizing",
  "Vector to Embroidery",
  "3D Puff Digitizing",
  "Applique Embroidery",
  "Custom Design",
  "Patch Digitizing", // ✅ 6th service
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`hero-slide ${i === current ? "active" : ""}`}
          >
            <Image src={img} alt="Hero" fill priority style={{ objectFit: "cover" }} />
          </div>
        ))}

        <div className="hero-text">
          <h1>Embroidery Digitizing</h1>
          <p>Fast • Affordable • Professional</p>
          <a
            href="https://wa.me/92258062306"
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>

      <div className="gradient-bridge"></div>
      {/* SERVICES */}
      <section id="services" className="section">
        <h2 className="section-title luxury ">Our Services</h2>

        <div className="grid services-grid">
          {services.map((s, i) => (
            <div key={i} className="card service-card">
              {/* Service Image */}
              <div className="service-img">
                <img
                  src={`/Box${i + 1}.jpg`}
                  alt={s}
                />
              </div>

              {/* Service Content */}
              <div className="service-content">
                <h3>{s}</h3>
                <p>
                  High-quality embroidery digitizing with clean stitching,
                  fast turnaround, and production-ready results.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="section dark">
        <h2>Our Work</h2>
        <div className="grid">
          {workImages.map((img, i) => (
            <Image
              key={i}
              src={img}
              alt="Work"
              width={220}
              height={220}
              className="portfolio-img"
            />
          ))}
        </div>
      </section>
    </>
  );
}