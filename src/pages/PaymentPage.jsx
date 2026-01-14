import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import "../style/PaymentPage.css";

const PaymentPage = () => {
  const { booking_code } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);

  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const total = useMemo(() => Number(booking?.total_price || 0), [booking]);

  // 1) Fetch booking + payment existing
  useEffect(() => {
    const fetchAll = async () => {
      setErr("");
      setMsg("");
      setLoading(true);

      try {
        // booking detail
        const resBooking = await api.get(`/bookings/${booking_code}`);
        const b = resBooking.data?.data || resBooking.data?.booking || resBooking.data;
        setBooking(b);

        // payment existing (boleh 404 kalau belum ada)
        try {
          const resPay = await api.get(`/payments/booking/${booking_code}`);
          const p = resPay.data?.data || resPay.data?.payment || resPay.data;
          setPayment(p);

          // kalau sudah ada payment_method, set dropdownnya
          if (p?.payment_method) setMethod(p.payment_method);
        } catch {
          setPayment(null);
        }
      } catch (e) {
        setErr(e?.response?.data?.message || "Gagal memuat data pembayaran.");
      } finally {
        setLoading(false);
      }
    };

    if (booking_code) fetchAll();
  }, [booking_code]);

  // 2) Buat payment pending kalau belum ada
  const ensurePayment = async () => {
    // kalau payment sudah ada, pakai itu
    if (payment?.payment_code) return payment;

    const res = await api.post("/payments", {
      booking_code,
      payment_method: method,
    });

    const p = res.data?.data || res.data?.payment || res.data;
    setPayment(p);
    return p;
  };

  // 3) Confirm payment -> paid
  const handleConfirm = async () => {
    setErr("");
    setMsg("");

    if (!method) {
      setErr("Pilih metode pembayaran dulu ya.");
      return;
    }

    // kalau booking sudah paid, langsung ke detail
    if (booking?.status === "paid") {
      setMsg("Booking sudah PAID. Mengarah ke detail...");
      setTimeout(() => navigate(`/detail-booking/${booking_code}`), 800);
      return;
    }

    setProcessing(true);

    try {
      // buat payment pending kalau belum ada
      const p = await ensurePayment();

      if (!p?.payment_code) {
        throw new Error("payment_code tidak ditemukan.");
      }

      // confirm paid
      await api.post(`/payments/${p.payment_code}/confirm`);

      setMsg("Pembayaran berhasil ✅");

      // refresh booking & payment biar status update
      const resBooking = await api.get(`/bookings/${booking_code}`);
      const b = resBooking.data?.data || resBooking.data?.booking || resBooking.data;
      setBooking(b);

      const resPay = await api.get(`/payments/booking/${booking_code}`);
      const newPay = resPay.data?.data || resPay.data?.payment || resPay.data;
      setPayment(newPay);

      // redirect ke detail booking
      setTimeout(() => navigate(`/detail-booking/${booking_code}`), 900);
    } catch (e) {
      setErr(e?.response?.data?.message || e?.message || "Gagal konfirmasi pembayaran.");
    } finally {
      setProcessing(false);
    }
  };

  const handleBack = () => navigate(`/detail-booking/${booking_code}`);

  return (
    <div className="pay-wrap">
      <div className="pay-head">
        <h2>Pembayaran</h2>
        <p>Booking Code: <b>{booking_code}</b></p>
      </div>

      {loading ? <p className="pay-info">Loading...</p> : null}
      {err ? <p className="pay-error">{err}</p> : null}
      {msg ? <p className="pay-success">{msg}</p> : null}

      {!loading && booking ? (
        <div className="pay-card">
          <div className="pay-grid">
            <div className="pay-item">
              <b>Tipe Kamar</b>
              <div>{booking?.room?.type || booking?.room?.name || "-"}</div>
            </div>

            <div className="pay-item">
              <b>Status Booking</b>
              <div className={`badge ${booking.status}`}>{booking.status}</div>
            </div>

            <div className="pay-item">
              <b>Check-in</b>
              <div>{booking.checkin}</div>
            </div>

            <div className="pay-item">
              <b>Check-out</b>
              <div>{booking.checkout}</div>
            </div>
          </div>

          <hr className="pay-divider" />

          <div className="pay-total">
            <div className="label">Total Bayar</div>
            <div className="value">Rp {total.toLocaleString("id-ID")}</div>
          </div>

          <div className="pay-form">
            <label>Metode Pembayaran</label>
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="">-- Pilih Pembayaran --</option>
              {/* value dikirim ke backend. Aman pakai string ini */}
              <option value="BCA">BCA - 1234567890</option>
              <option value="BRI">BRI - 0987654321</option>
              <option value="Mandiri">Mandiri - 1122334455</option>
            </select>

            <div className="pay-meta">
              <div>
                <b>Payment Code:</b> {payment?.payment_code || "-"}
              </div>
              <div>
                <b>Status Payment:</b> {payment?.status || "-"}
              </div>
            </div>

            <div className="pay-actions">
              <button className="btn secondary" onClick={handleBack} disabled={processing}>
                Kembali
              </button>

              <button className="btn primary" onClick={handleConfirm} disabled={processing}>
                {processing ? "Memproses..." : "Konfirmasi Pembayaran"}
              </button>
            </div>

            <small className="pay-note">
              Setelah pembayaran <b>PAID</b>, kamu bisa cetak nota dari halaman Detail Booking.
            </small>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default PaymentPage;
