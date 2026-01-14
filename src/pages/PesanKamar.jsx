import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import "../style/PesanKamar.css";

const PesanKamar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const roomIdRaw = searchParams.get("room_id");
  const type = searchParams.get("type");
  const harga = searchParams.get("harga");

  const roomId = useMemo(() => {
    if (!roomIdRaw) return null;
    const n = Number(roomIdRaw);
    return Number.isFinite(n) ? n : null;
  }, [roomIdRaw]);

  const [form, setForm] = useState({
    nama: "",
    email: "",
    telp: "",
    checkin: "",
    checkout: "",
    typeKamar: "",
    harga: 0,
    total: 0,
  });

  // ambil data kamar dari query
  useEffect(() => {
    if (type && harga) {
      setForm((prev) => ({
        ...prev,
        typeKamar: type,
        harga: Number(harga) || 0,
      }));
    }
  }, [type, harga]);

  // hitung total otomatis
  useEffect(() => {
    if (form.checkin && form.checkout) {
      const inDate = new Date(form.checkin);
      const outDate = new Date(form.checkout);
      const nights = (outDate - inDate) / (1000 * 60 * 60 * 24);

      if (nights > 0) {
        setForm((prev) => ({ ...prev, total: nights * prev.harga }));
      } else {
        setForm((prev) => ({ ...prev, total: 0 }));
      }
    }
  }, [form.checkin, form.checkout, form.harga]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!roomId) {
      setError("Room ID tidak ditemukan. Silakan pesan dari halaman pilih kamar.");
      return;
    }

    if (!form.checkin || !form.checkout) {
      setError("Tanggal check-in dan check-out wajib diisi.");
      return;
    }

    if (new Date(form.checkout) <= new Date(form.checkin)) {
      setError("Tanggal check-out harus lebih besar dari check-in.");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/bookings", {
        room_id: roomId,
        checkin: form.checkin,
        checkout: form.checkout,
      });

      const bookingCode =
        res.data?.booking?.booking_code ||
        res.data?.data?.booking_code ||
        res.data?.booking_code;

      if (!bookingCode) {
        setError("Booking berhasil dibuat, tapi booking_code tidak ditemukan di response.");
        return;
      }

      navigate(`/booking-success/${bookingCode}`);
    } catch (err) {
      const status = err?.response?.status;

      if (status === 401) {
        setError("Unauthenticated. Silakan logout lalu login ulang.");
      } else {
        setError(err?.response?.data?.message || "Gagal membuat booking. Coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pesan-container">
      <form className="pesan-card" onSubmit={handleSubmit}>
        <h2>Pesan Kamar</h2>

        {error ? (
          <p style={{ color: "crimson", fontWeight: 800, marginBottom: 12 }}>
            {error}
          </p>
        ) : null}

        <label>Nama Lengkap</label>
        <input
          name="nama"
          placeholder="Masukkan nama lengkap"
          value={form.nama}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="contoh@email.com"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>No Telepon</label>
        <input
          name="telp"
          placeholder="08xxxxxxxxxx"
          value={form.telp}
          onChange={handleChange}
          required
        />

        <div className="date-group">
          <div>
            <label>Check-in</label>
            <input
              type="date"
              name="checkin"
              value={form.checkin}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Check-out</label>
            <input
              type="date"
              name="checkout"
              value={form.checkout}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <label>Tipe Kamar</label>
        <input value={form.typeKamar} readOnly />

        <label>Harga / Malam</label>
        <input value={`Rp ${form.harga.toLocaleString("id-ID")}`} readOnly />

        <div className="total">
          <span>Total Bayar</span>
          <span>Rp {form.total.toLocaleString("id-ID")}</span>
        </div>

        <button type="submit" disabled={loading || form.total <= 0}>
          {loading ? "Memproses..." : "Konfirmasi Booking"}
        </button>
      </form>
    </div>
  );
};

export default PesanKamar;
