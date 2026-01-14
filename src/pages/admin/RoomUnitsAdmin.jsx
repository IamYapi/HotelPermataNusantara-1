import React, { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import "../../style/AdminUnits.css";
import { Link } from "react-router-dom";

export default function RoomUnitsAdmin() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [units, setUnits] = useState([]);

  const [roomNumber, setRoomNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  // --- load rooms (public endpoint)
  useEffect(() => {
    const loadRooms = async () => {
      setErr("");
      try {
        const res = await api.get("/rooms");
        const list = res.data || [];
        setRooms(list);
        if (list[0]?.id) setSelectedRoomId(String(list[0].id));
      } catch (e) {
        setErr("Gagal load data kamar (/rooms).");
      }
    };
    loadRooms();
  }, []);

  // --- load units by room
  const fetchUnits = async (roomId) => {
    if (!roomId) return;
    setErr("");
    try {
      const res = await api.get(`/admin/rooms/${roomId}/units`);
      setUnits(res.data?.units || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Gagal load unit kamar.");
    }
  };

  useEffect(() => {
    fetchUnits(selectedRoomId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRoomId]);

  const selectedRoom = useMemo(() => {
    return rooms.find((r) => String(r.id) === String(selectedRoomId));
  }, [rooms, selectedRoomId]);

  const totalUnits = units.length;
  const activeUnits = units.filter((u) => u.is_active).length;

  const addUnit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!selectedRoomId) return setErr("Pilih tipe kamar dulu.");
    if (!roomNumber.trim()) return setErr("Nomor kamar wajib diisi.");

    try {
      setLoading(true);
      await api.post("/admin/room-units", {
        room_id: Number(selectedRoomId),
        room_number: roomNumber.trim(),
      });

      setMsg("Unit berhasil ditambahkan ✅");
      setRoomNumber("");
      await fetchUnits(selectedRoomId);
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Gagal tambah unit.");
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = async (id) => {
    setMsg("");
    setErr("");
    try {
      await api.patch(`/admin/room-units/${id}/toggle`);
      await fetchUnits(selectedRoomId);
    } catch (e) {
      setErr(e?.response?.data?.message || "Gagal ubah status unit.");
    }
  };

  return (
    <div className="au-page">
      <div className="au-card">
        <div className="au-top">
          <div>
            <h2 className="au-title">Kelola Unit Kamar (Stok)</h2>
            <p className="au-sub">
              Stok kamar = jumlah unit (nomor kamar). Tambah stok = tambah unit baru.
            </p>
          </div>

          <Link className="au-back" to="/admin/dashboard">
            ← Kembali
          </Link>
        </div>

        {err ? <div className="au-alert err">{err}</div> : null}
        {msg ? <div className="au-alert ok">{msg}</div> : null}

        <div className="au-grid">
          {/* kiri: pilih room + tambah unit */}
          <div className="au-panel">
            <div className="au-row">
              <label>Tipe Kamar</label>
              <select
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.type || r.name || `Room #${r.id}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="au-stats">
              <div className="au-stat">
                <span>Total Unit</span>
                <b>{totalUnits}</b>
              </div>
              <div className="au-stat">
                <span>Aktif</span>
                <b>{activeUnits}</b>
              </div>
              <div className="au-stat">
                <span>Nonaktif</span>
                <b>{totalUnits - activeUnits}</b>
              </div>
            </div>

            <div className="au-roominfo">
              <p>
                <b>Harga:</b>{" "}
                {selectedRoom?.price
                  ? `Rp ${Number(selectedRoom.price).toLocaleString("id-ID")}`
                  : "-"}
              </p>
            </div>

            <form className="au-form" onSubmit={addUnit}>
              <div className="au-row">
                <label>Tambah Nomor Kamar</label>
                <input
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="contoh: 106 / 206 / A-01"
                />
              </div>

              <button className="au-btn primary" disabled={loading}>
                {loading ? "Menyimpan..." : "Tambah Unit"}
              </button>
            </form>
          </div>

          {/* kanan: list unit */}
          <div className="au-panel">
            <h3 className="au-h3">Daftar Unit</h3>

            {units.length === 0 ? (
              <p className="au-empty">Belum ada unit untuk tipe kamar ini.</p>
            ) : (
              <div className="au-units">
                {units.map((u) => (
                  <div key={u.id} className="au-unit">
                    <div className="au-unit-left">
                      <div className="au-unit-num">{u.room_number}</div>
                      <div className={`au-badge ${u.is_active ? "active" : "off"}`}>
                        {u.is_active ? "ACTIVE" : "OFF"}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="au-btn secondary"
                      onClick={() => toggleUnit(u.id)}
                    >
                      {u.is_active ? "Nonaktifkan" : "Aktifkan"}
                    </button>
                  </div>
                ))}
              </div>
            )}

            <p className="au-note">
              Unit <b>OFF</b> tidak akan dipakai saat user booking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
