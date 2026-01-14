import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../style/Home.css";

/* ===============================
   DATA FASILITAS
================================ */
const fasilitasData = [
  {
    title: "Gym",
    image: "/images/gym.jpg",
    desc: "Gym modern dengan peralatan lengkap dan personal trainer profesional."
  },
  {
    title: "Kolam Renang",
    image: "/images/pool.jpg",
    desc: "Kolam renang bersih dan nyaman untuk relaksasi."
  },
  {
    title: "Lapangan Basket",
    image: "/images/basket.jpg",
    desc: "Lapangan basket outdoor dengan standar nasional."
  },
  {
    title: "Sauna",
    image: "/images/sauna.jpg",
    desc: "Sauna eksklusif untuk relaksasi dan kesehatan tubuh."
  }
];

const Home = () => {
  const [selectedFasilitas, setSelectedFasilitas] = useState(null);

   const handleScrollKamar = () => {
    const section = document.getElementById("kamar");
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };
  
  return (
    <>
      {/* ================= HERO ================= */}
      <header className="hero">
        <div className="hero-content">
          <h1>Hotel Permata Nusantara</h1>
          <p>Kenyamanan dan kemewahan terbaik untuk pengalaman menginap Anda</p>

          <button className="hero-btn" onClick={handleScrollKamar}>
            Pesan Sekarang
          </button>
        </div>
      </header>

      {/* ================= TYPE KAMAR ================= */}
      <section id="kamar" className="section section-kamar">
        <h2 className="section-title">Type Kamar</h2>

        <div className="room-grid">
          <div className="room-card">
            <img src="/images/std.jpg" alt="Standard Room" />
            <h3>Standard Room</h3>
            <p>Nyaman & ekonomis</p>
            <span className="price">Rp 350.000 / malam</span>

            <Link
              to="/pesan-kamar?room_id=1&type=Standard%20Room&harga=350000"
              className="btn-room"
            >
              Pesan
            </Link>
          </div>

          <div className="room-card">
            <img src="/images/exe.jpg" alt="Deluxe Room" />
            <h3>Deluxe Room</h3>
            <p>Luas & elegan</p>
            <span className="price">Rp 550.000 / malam</span>

            <Link
              to="/pesan-kamar?room_id=2&type=Deluxe%20Room&harga=550000"
              className="btn-room"
            >
              Pesan
            </Link>
          </div>

          <div className="room-card">
            <img src="/images/presiden.jpg" alt="Suite Room" />
            <h3>Suite Room</h3>
            <p>Kemewahan maksimal</p>
            <span className="price">Rp 900.000 / malam</span>

            <Link
              to="/pesan-kamar?room_id=3&type=Suite%20Room&harga=900000"
              className="btn-room"
            >
              Pesan
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FASILITAS ================= */}
      <section id="fasilitas" className="section section-fasilitas">
        <h2 className="section-title">Fasilitas Hotel</h2>

        <div className="fasilitas-grid">
          {fasilitasData.map((item, index) => (
            <div
              key={index}
              className="fasilitas-card"
              onClick={() => setSelectedFasilitas(item)}
            >
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section section-contact">
        <h2 className="section-title">Contact & Media Sosial</h2>

        <div className="contact-wrapper">
          <div className="contact-map">
            <iframe
              title="Hotel Permata Nusantara"
              src="https://www.google.com/maps?q=Jakarta&output=embed"
              loading="lazy"
              allowFullScreen
            />
          </div>

          <div className="contact-info">
            <h3>Hotel Permata Nusantara</h3>
            <p>📍 Jl. Nusantara No. 88, Indonesia</p>
            <p>📞 0859-1406-01397</p>
            <p>✉️ info@hotelpermatanusantara.com</p>

            <div className="social-media">
              <a
                href="https://www.instagram.com/yafiradifan_?igsh=aW50a2Jkem4yejcw"
                target="_blank"
                rel="noreferrer"
                className="social instagram"
              >
                {/* IG SVG */}
                <svg viewBox="0 0 24 24">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6.5-.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                </svg>
                Instagram
              </a>

              <a
                href="https://www.tiktok.com/@iamyapi?_r=1&_t=ZS-92nWsWPdUNk"
                target="_blank"
                rel="noreferrer"
                className="social tiktok"
              >
                {/* TikTok SVG */}
                <svg viewBox="0 0 24 24">
                  <path d="M16 2c.6 2.7 2.3 4.5 5 5v4c-2 0-3.7-.6-5-1.6V16a6 6 0 11-6-6h1v4a2 2 0 102 2V2h3z" />
                </svg>
                TikTok
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FLOATING SOCIAL ================= */}
      <div className="floating-social">
        <a
          href="https://www.instagram.com/yafiradifan_?igsh=aW50a2Jkem4yejcw"
          target="_blank"
          rel="noreferrer"
          className="float ig"
        >
          <svg viewBox="0 0 24 24">
            <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10z" />
          </svg>
        </a>

        <a
          href="https://www.tiktok.com/@iamyapi?_r=1&_t=ZS-92nWsWPdUNk"
          target="_blank"
          rel="noreferrer"
          className="float tt"
        >
          <svg viewBox="0 0 24 24">
            <path d="M16 2c.6 2.7 2.3 4.5 5 5v4c-2 0-3.7-.6-5-1.6V16a6 6 0 11-6-6h1v4a2 2 0 102 2V2h3z" />
          </svg>
        </a>

        <a
          href="https://wa.me/62859140601397?text=Halo%20Hotel%20Permata%20Nusantara,%20saya%20ingin%20bertanya"
          target="_blank"
          rel="noreferrer"
          className="float wa"
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 2a10 10 0 00-8.5 15.3L2 22l4.8-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-2.8.8.9-2.7-.2-.3A8 8 0 1112 20zm4.4-5.6c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1-.1.2-.6.7-.7.8-.1.1-.3.1-.5 0-.2-.1-.9-.3-1.7-1-.6-.6-1-1.3-1.1-1.5-.1-.2 0-.4.1-.5.1-.1.2-.3.3-.4.1-.1.1-.2.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.2-.7-1.7-.2-.5-.4-.4-.5-.4h-.4c-.1 0-.4.1-.6.3-.2.2-.8.8-.8 2 0 1.2.9 2.4 1 2.6.1.2 1.8 2.8 4.4 3.9.6.3 1.1.5 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.2-.1-.4-.2z"/>
          </svg>
        </a>
      </div>

      {/* ================= POPUP FASILITAS ================= */}
      {selectedFasilitas && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedFasilitas(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedFasilitas(null)}
            >
              ✕
            </button>

            <img
              src={selectedFasilitas.image}
              alt={selectedFasilitas.title}
            />
            <h3>{selectedFasilitas.title}</h3>
            <p>{selectedFasilitas.desc}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
