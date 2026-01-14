import React from "react";
import "./TypeKamar.css";

const TypeKamar = () => {
  return (
    <div className="typekamar-page">
      {/* Header */}
      <header className="typekamar-header">
        <h1>HOTEL PERMATA NUSANTARA</h1>
        <h2>Type Kamar</h2>
      </header>

      {/* Deskripsi */}
      <section className="typekamar-desc">
        <p>
          <strong>Suite Room</strong> mempunyai fasilitas ruangan yang luas,
          terdapat ruang tamu kecil yang disertai dengan sofa untuk bersantai,
          dan memiliki kamar mandi yang luas juga disertai bathub.
        </p>

        <p>
          <strong>Presidential Room</strong> mempunyai fasilitas yang sangat
          lengkap mulai dari ruang tamu, dapur, ruang makan, balkon, hingga
          menyajikan pemandangan terbaik.
        </p>
      </section>

      {/* List Kamar */}
      <section className="typekamar-list">
        <div className="kamar-card">
          <h3>SUITE ROOM</h3>
          <p className="harga">Rp. 599.000 / night</p>
          <button className="btn-pesan">PESAN</button>
        </div>

        <div className="kamar-card">
          <h3>PRESIDENTIAL ROOM</h3>
          <p className="harga">Rp. 799.000 / night</p>
          <button className="btn-pesan">PESAN</button>
        </div>
      </section>
    </div>
  );
};

export default TypeKamar;
