import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import "../style/CetakBookingPage.css";

const CetakBooking = () => {
  const { booking_code } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const bookingStatus = (booking?.status || "").toLowerCase();
  const canPrint = bookingStatus === "paid";

  const total = useMemo(() => Number(booking?.total_price || 0), [booking]);

  useEffect(() => {
    const fetchAll = async () => {
      setErr("");
      setLoading(true);

      try {
        // Booking detail
        const resBooking = await api.get(`/bookings/${booking_code}`);
        const b = resBooking.data?.data || resBooking.data?.booking || resBooking.data;
        setBooking(b);

        // Payment detail (optional)
        try {
          const resPay = await api.get(`/payments/booking/${booking_code}`);
          const p = resPay.data?.data || resPay.data?.payment || resPay.data;
          setPayment(p);
        } catch {
          setPayment(null);
        }
      } catch (e) {
        setErr(e?.response?.data?.message || "Gagal memuat data untuk cetak nota.");
      } finally {
        setLoading(false);
      }
    };

    if (booking_code) fetchAll();
  }, [booking_code]);

  const onPrint = () => {
    window.print();
  };

  if (loading) return <p style={{ padding: 40 }}>Loading...</p>;
  if (err) return <p style={{ padding: 40, color: "red" }}>{err}</p>;
  if (!booking) return <p style={{ padding: 40 }}>Data booking tidak ditemukan.</p>;

  return (
    <div className="printpage-wrap">
      <div className="printpage-head no-print">
        <h2>Nota Booking</h2>
        <p>
          Kode Booking: <b>{booking_code}</b>
        </p>
      </div>

      {!canPrint ? (
        <div className="printpage-warning no-print">
          Booking kamu masih <b>{bookingStatus || "pending"}</b>. Nota hanya bisa dicetak jika sudah{" "}
          <b>paid</b>.
          <div className="printpage-warning-actions">
            <button className="btn secondary" onClick={() => navigate(`/detail-booking/${booking_code}`)}>
              Kembali ke Detail
            </button>
            <button className="btn primary" onClick={() => navigate(`/payment/${booking_code}`)}>
              Bayar Sekarang
            </button>
          </div>
        </div>
      ) : null}

      <div className="nota-wrapper">
        <div className="nota-card">
          <div className="nota-top">
            <h1>Hotel Permata Nusantara</h1>
            <p className="subtitle">BUKTI RESERVASI RESMI</p>
          </div>

          <div className="nota-status">
            <span className={`badge ${bookingStatus || "pending"}`}>{bookingStatus || "pending"}</span>
            <span className={`paybadge ${(payment?.status || "none").toLowerCase()}`}>
              payment: {payment?.status || "-"}
            </span>
          </div>

          <hr />

          <div className="nota-grid">
            <div className="nota-item">
              <b>Kode Booking</b>
              <div className="kode">{booking?.booking_code || booking_code}</div>
            </div>

            <div className="nota-item">
              <b>Kode Payment</b>
              <div>{payment?.payment_code || "-"}</div>
            </div>

            <div className="nota-item">
              <b>Nama</b>
              <div>{booking?.user?.name || "-"}</div>
            </div>

            <div className="nota-item">
              <b>Email</b>
              <div>{booking?.user?.email || "-"}</div>
            </div>

            <div className="nota-item">
              <b>Tipe Kamar</b>
              <div>{booking?.room?.type || booking?.room?.name || "-"}</div>
            </div>

            <div className="nota-item">
              <b>Periode</b>
              <div>
                {booking?.checkin || "-"} → {booking?.checkout || "-"}
              </div>
            </div>

            <div className="nota-item full">
              <b>Metode Pembayaran</b>
              <div>{payment?.payment_method || "-"}</div>
            </div>
          </div>

          <div className="nota-total">
            <div className="label">Total Bayar</div>
            <div className="value">Rp {total.toLocaleString("id-ID")}</div>
          </div>

          <div className="nota-footer">
            <p>Terima kasih telah melakukan reservasi di Hotel Permata Nusantara.</p>
            <p className="small">Simpan bukti ini sebagai tanda reservasi yang sah.</p>
          </div>

          {/* tombol print hanya muncul kalau paid */}
          {canPrint ? (
            <div className="nota-actions no-print">
              <button className="btn secondary" onClick={() => navigate(`/detail-booking/${booking_code}`)}>
                Kembali
              </button>
              <button className="btn primary" onClick={onPrint}>
                Cetak Nota
              </button>
            </div>
          ) : (
            <div className="nota-actions no-print">
              <button className="btn secondary" onClick={() => navigate(`/detail-booking/${booking_code}`)}>
                Kembali
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CetakBooking;
