import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../style/CekBookingPage.css";

const CekBooking = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const fetchMyBookings = async () => {
    setErr("");
    setLoading(true);

    try {
      const res = await api.get("/bookings/me");
      const list = res.data?.data || res.data?.bookings || res.data || [];
      setBookings(Array.isArray(list) ? list : []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Gagal mengambil data booking.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const sorted = useMemo(() => {
    // urutkan terbaru (kalau backend sudah latest juga, ini tetap aman)
    const copy = [...bookings];
    copy.sort((a, b) => {
      const da = new Date(a.created_at || a.updated_at || 0).getTime();
      const db = new Date(b.created_at || b.updated_at || 0).getTime();
      return db - da;
    });
    return copy;
  }, [bookings]);

  return (
    <div className="cekpage-wrap">
      <div className="cekpage-head">
        <h2>Booking Saya</h2>
        <p>Cek status booking kamu dan lanjut pembayaran jika masih pending.</p>

        <button className="cekpage-refresh" onClick={fetchMyBookings}>
          Refresh
        </button>
      </div>

      {loading ? <p className="cekpage-info">Loading...</p> : null}
      {err ? <p className="cekpage-error">{err}</p> : null}

      {!loading && !err ? (
        sorted.length === 0 ? (
          <div className="cekpage-empty">
            <h3>Belum ada booking</h3>
            <p>Yuk pesan kamar dulu di halaman Home.</p>
            <button className="btn primary" onClick={() => navigate("/")}>
              Kembali ke Home
            </button>
          </div>
        ) : (
          <div className="cekpage-list">
            {sorted.map((b) => {
              const status = (b?.status || "pending").toLowerCase();
              const code = b?.booking_code;

              return (
                <div className="cekcard" key={code}>
                  <div className="cekcard-top">
                    <div>
                      <div className="cekcard-room">
                        {b?.room?.type || b?.room?.name || `Room #${b?.room_id || "-"}`}
                      </div>
                      <div className="cekcard-code">Kode: <b>{code}</b></div>
                    </div>

                    <span className={`badge ${status}`}>{status}</span>
                  </div>

                  <div className="cekcard-mid">
                    <div className="cekmeta">
                      <b>Check-in</b>
                      <span>{b?.checkin || "-"}</span>
                    </div>
                    <div className="cekmeta">
                      <b>Check-out</b>
                      <span>{b?.checkout || "-"}</span>
                    </div>
                    <div className="cekmeta">
                      <b>Total</b>
                      <span>
                        Rp {Number(b?.total_price || 0).toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>

                  <div className="cekcard-actions">
                    <button
                      className="btn secondary"
                      onClick={() => navigate(`/detail-booking/${code}`)}
                    >
                      Detail
                    </button>

                    {status === "pending" ? (
                      <button
                        className="btn primary"
                        onClick={() => navigate(`/payment/${code}`)}
                      >
                        Bayar
                      </button>
                    ) : null}

                    {status === "paid" ? (
                      <button
                        className="btn primary"
                        onClick={() => navigate(`/cetak-booking/${code}`)}
                      >
                        Cetak Nota
                      </button>
                    ) : null}
                  </div>

                  {status === "pending" ? (
                    <small className="cekcard-note warn">
                      Booking masih pending. Lanjut pembayaran untuk mengunci booking.
                    </small>
                  ) : status === "paid" ? (
                    <small className="cekcard-note ok">
                      Booking sudah paid. Kamu bisa cetak nota.
                    </small>
                  ) : (
                    <small className="cekcard-note neutral">
                      Status booking: <b>{status}</b>
                    </small>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : null}
    </div>
  );
};

export default CekBooking;
