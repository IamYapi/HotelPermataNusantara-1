import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../api/axios";
import "../style/BookingSuccess.css";

const BookingSuccess = () => {
  const { booking_code } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setErr("");
      try {
        const res = await api.get(`/bookings/${booking_code}`);
        const b = res.data?.booking || res.data?.data || res.data;
        setBooking(b);
      } catch (e) {
        setErr(e?.response?.data?.message || "Booking tidak ditemukan.");
      } finally {
        setLoading(false);
      }
    };

    if (booking_code) run();
    else {
      setErr("Booking code tidak ada di URL.");
      setLoading(false);
    }
  }, [booking_code]);

  const formatRp = (n) => `Rp ${Number(n || 0).toLocaleString("id-ID")}`;

  const periode = booking
    ? `${booking.checkin || "-"} ~ ${booking.checkout || "-"}`
    : "-";

  const tipeKamar = booking?.room?.type || booking?.room?.name || "-";
  const total = booking?.total_price || 0;

  return (
    <div className="bs-page">
      <div className="bs-wrap">
        <div className="bs-title">
          <h1>Booking Berhasil</h1>
          <span className="bs-check">✅</span>
        </div>

        <p className="bs-desc">
          Booking kamu tersimpan. Kamu bisa bayar sekarang atau nanti lewat menu{" "}
          <b>Cek Booking</b>.
        </p>

        {loading ? (
          <div className="bs-card">
            <p className="bs-loading">Memuat data booking...</p>
          </div>
        ) : err ? (
          <div className="bs-card">
            <p className="bs-error">{err}</p>
            <div className="bs-actions">
              <button className="bs-btn secondary" onClick={() => navigate("/")}>
                Kembali ke Home
              </button>
              <Link className="bs-btn primary" to="/cek-booking">
                Cek Booking
              </Link>
            </div>
          </div>
        ) : (
          <div className="bs-card">
            {/* GRID 2 KOLOM */}
            <div className="bs-grid">
              <div className="bs-box">
                <div className="bs-label">Kode Booking</div>
                <div className="bs-value code">{booking?.booking_code}</div>

                <div className="bs-divider" />

                <div className="bs-label">Tipe Kamar</div>
                <div className="bs-value">{tipeKamar}</div>
              </div>

              <div className="bs-box">
                <div className="bs-label">Status</div>
                <div className={`bs-badge ${booking?.status || "pending"}`}>
                  {booking?.status || "pending"}
                </div>

                <div className="bs-divider" />

                <div className="bs-label">Periode</div>
                <div className="bs-value">{periode}</div>
              </div>
            </div>

            {/* TOTAL */}
            <div className="bs-total">
              <div className="bs-total-label">Total Bayar</div>
              <div className="bs-total-value">{formatRp(total)}</div>
            </div>

            {/* BUTTONS */}
            <div className="bs-actions">
              <button
                className="bs-btn primary"
                onClick={() => navigate(`/payment/${booking.booking_code}`)}
              >
                Bayar Sekarang
              </button>

              <button
                className="bs-btn secondary"
                onClick={() => navigate("/cek-booking")}
              >
                Bayar Nanti
              </button>
            </div>

            <p className="bs-note">
              Kamu bisa bayar nanti lewat menu <b>Cek Booking</b> → <b>Detail</b> →{" "}
              <b>Bayar</b>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingSuccess;
