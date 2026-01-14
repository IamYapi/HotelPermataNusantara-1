import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import "../style/DetailBookingPage.css";

const DetailBooking = () => {
  const { kode, booking_code } = useParams();
  const navigate = useNavigate();

  // kompatibilitas: ada yang pakai :kode, ada yang pakai :booking_code
  const code = booking_code || kode;

  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const total = useMemo(() => Number(booking?.total_price || 0), [booking]);

  const bookingStatus = (booking?.status || "").toLowerCase();

  useEffect(() => {
    const fetchData = async () => {
      setErr("");
      setMsg("");
      setLoading(true);

      try {
        // booking detail
        const resBooking = await api.get(`/bookings/${code}`);
        const b = resBooking.data?.data || resBooking.data?.booking || resBooking.data;
        setBooking(b);

        // payment info (optional)
        try {
          const resPay = await api.get(`/payments/booking/${code}`);
          const p = resPay.data?.data || resPay.data?.payment || resPay.data;
          setPayment(p);
        } catch {
          setPayment(null);
        }
      } catch (e) {
        setErr(e?.response?.data?.message || "Gagal memuat detail booking.");
      } finally {
        setLoading(false);
      }
    };

    if (code) fetchData();
  }, [code]);

  const canPay = bookingStatus === "pending";
  const canPrint = bookingStatus === "paid";

  return (
    <div className="detailpage-wrap">
      <div className="detailpage-head">
        <h2>Detail Booking</h2>
        <p>
          Kode Booking: <b>{code}</b>
        </p>
      </div>

      {loading ? <p className="detailpage-info">Loading...</p> : null}
      {err ? <p className="detailpage-error">{err}</p> : null}
      {msg ? <p className="detailpage-success">{msg}</p> : null}

      {!loading && booking ? (
        <div className="detailpage-card">
          <div className="detailpage-grid">
            <div className="detailpage-item">
              <b>Status Booking</b>
              <span className={`badge ${bookingStatus || "pending"}`}>
                {bookingStatus || "pending"}
              </span>
            </div>

            <div className="detailpage-item">
              <b>Tipe Kamar</b>
              <div>{booking?.room?.type || booking?.room?.name || "-"}</div>
            </div>

            <div className="detailpage-item">
              <b>Check-in</b>
              <div>{booking?.checkin || "-"}</div>
            </div>

            <div className="detailpage-item">
              <b>Check-out</b>
              <div>{booking?.checkout || "-"}</div>
            </div>

            <div className="detailpage-item full">
              <b>Total</b>
              <div className="detailpage-total">Rp {total.toLocaleString("id-ID")}</div>
            </div>
          </div>

          <hr className="detailpage-divider" />

          <div className="detailpage-payment">
            <h3>Info Pembayaran</h3>

            <div className="detailpage-paygrid">
              <div className="paybox">
                <b>Payment Code</b>
                <div>{payment?.payment_code || "-"}</div>
              </div>

              <div className="paybox">
                <b>Metode</b>
                <div>{payment?.payment_method || "-"}</div>
              </div>

              <div className="paybox">
                <b>Status Payment</b>
                <div className={`paystatus ${payment?.status || "none"}`}>
                  {payment?.status || "-"}
                </div>
              </div>
            </div>

            {canPay ? (
              <div className="detailpage-hint warn">
                Status masih <b>pending</b>. Silakan lakukan pembayaran untuk mengunci booking.
              </div>
            ) : canPrint ? (
              <div className="detailpage-hint ok">
                Pembayaran <b>paid</b>. Kamu sudah bisa cetak nota.
              </div>
            ) : (
              <div className="detailpage-hint neutral">
                Status booking: <b>{bookingStatus}</b>
              </div>
            )}
          </div>

          <div className="detailpage-actions">
            <button className="btn secondary" onClick={() => navigate("/cek-booking")}>
              Kembali
            </button>

            {canPay ? (
              <button className="btn primary" onClick={() => navigate(`/payment/${code}`)}>
                Bayar Sekarang
              </button>
            ) : null}

            {canPrint ? (
              <button className="btn primary" onClick={() => navigate(`/cetak-booking/${code}`)}>
                Cetak Nota
              </button>
            ) : null}
          </div>

          {!canPrint ? (
            <small className="detailpage-note">
              * Nota hanya bisa dicetak jika status booking sudah <b>paid</b>.
            </small>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default DetailBooking;
