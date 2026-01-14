import React, { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import "../../style/DashboardAdmin.css";

export default function DashboardAdmin() {
  const [tab, setTab] = useState("bookings"); // bookings | units

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [stats, setStats] = useState(null);

  const [bookings, setBookings] = useState([]);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // detail modal
  const [selected, setSelected] = useState(null);

  // unit manager
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState("");
  const [units, setUnits] = useState([]);
  const [unitCounts, setUnitCounts] = useState(null);
  const [qty, setQty] = useState(1);

  const fmtRp = (n) => new Intl.NumberFormat("id-ID").format(Number(n || 0));

  const safeMsg = (e, fallback) => {
    const status = e?.response?.status;
    const msg = e?.response?.data?.message || e?.message || fallback;
    return status ? `Error ${status} - ${msg}` : msg;
  };

  const loadAll = async () => {
    setErr("");
    setLoading(true);

    // DEBUG: pastikan base URL bukan kosong
    // eslint-disable-next-line no-console
    console.log("ADMIN API BASE:", api?.defaults?.baseURL);

    try {
      const [bRes, sRes, rRes] = await Promise.all([
        api.get("/admin/bookings"),
        api.get("/admin/stats"),
        api.get("/rooms"),
      ]);

      setBookings(bRes.data?.bookings || []);
      setStats(sRes.data?.stats || null);

      const roomsData = rRes.data?.rooms || rRes.data || [];
      setRooms(Array.isArray(roomsData) ? roomsData : []);

      // default select room pertama
      if (!roomId && Array.isArray(roomsData) && roomsData.length) {
        setRoomId(String(roomsData[0].id));
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log("ADMIN LOAD ERROR:", e?.response || e);
      setErr(safeMsg(e, "Gagal load data admin"));
    } finally {
      setLoading(false);
    }
  };

  const loadUnits = async (rid) => {
    if (!rid) return;
    setErr("");
    try {
      const res = await api.get(`/admin/room-units?room_id=${rid}`);
      setUnits(res.data?.units || []);
      setUnitCounts(res.data?.counts || null);
    } catch (e) {
      setErr(safeMsg(e, "Gagal load unit."));
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (roomId) loadUnits(roomId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

  const filteredBookings = useMemo(() => {
    let list = Array.isArray(bookings) ? [...bookings] : [];

    if (statusFilter !== "all") {
      list = list.filter(
        (b) => String(b.status || "").toLowerCase() === statusFilter
      );
    }

    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter((b) => {
        const code = String(b.booking_code || "").toLowerCase();
        const uname = String(b.user?.name || "").toLowerCase();
        const email = String(b.user?.email || "").toLowerCase();
        const room = String(b.room?.name || b.room?.type || "").toLowerCase();
        const unit = String(b.room_unit?.room_number || "").toLowerCase();
        return (
          code.includes(s) ||
          uname.includes(s) ||
          email.includes(s) ||
          room.includes(s) ||
          unit.includes(s)
        );
      });
    }

    return list;
  }, [bookings, q, statusFilter]);

  const setStatus = async (id, status) => {
    setErr("");
    try {
      await api.put(`/admin/bookings/${id}/status`, { status });
      await loadAll();
    } catch (e) {
      setErr(safeMsg(e, "Gagal update status."));
    }
  };

  const addStock = async () => {
    if (!roomId) return;
    setErr("");
    try {
      await api.post("/admin/room-units/add-stock", {
        room_id: Number(roomId),
        qty: Number(qty),
      });
      await loadUnits(roomId);
      await loadAll();
    } catch (e) {
      setErr(safeMsg(e, "Gagal tambah stok."));
    }
  };

  const updateUnit = async (unitId, patch) => {
    setErr("");
    try {
      await api.patch(`/admin/room-units/${unitId}`, patch);
      await loadUnits(roomId);
      await loadAll();
    } catch (e) {
      setErr(safeMsg(e, "Gagal update unit."));
    }
  };

  const deleteUnit = async (unitId) => {
    setErr("");
    try {
      await api.delete(`/admin/room-units/${unitId}`);
      await loadUnits(roomId);
      await loadAll();
    } catch (e) {
      setErr(safeMsg(e, "Gagal hapus unit."));
    }
  };

  // adapt stats key kamu (yang sekarang masih snake_case)
  const sTotal = stats?.total_booking ?? "-";
  const sPending = stats?.pending ?? "-";
  const sConfirmed = stats?.confirmed ?? "-";
  const sPaid = stats?.paid ?? "-";
  const sUnitActive = stats?.unit_active ?? "-";
  const sUnitRenov = stats?.unit_renovation ?? "-";

  return (
    <div className="adm-wrap">
      <div className="adm-shell">
        <div className="adm-head">
          <div>
            <h1>Dashboard Admin</h1>
            <p>
              Kelola booking, lihat detail user, kelola unit (stok/renovasi), dan
              lihat statistik.
            </p>
          </div>

          <div className="adm-btns">
            <button className="btn gold" onClick={loadAll}>
              Refresh
            </button>
          </div>
        </div>

        {err ? <div className="adm-alert">{err}</div> : null}

        {/* STAT CARDS */}
        <div className="adm-stats">
          <div className="stat-card">
            <div className="stat-title">Total Booking</div>
            <div className="stat-value">{stats?.total_booking ?? "-"}</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Pending</div>
          <div className="stat-value">{stats?.pending ?? "-"}</div>
        </div>
      
        <div className="stat-card">
          <div className="stat-title">Paid</div>
          <div className="stat-value">{stats?.paid ?? "-"}</div>
        </div>
      
        <div className="stat-card">
          <div className="stat-title">Unit Active</div>
          <div className="stat-value">{stats?.unit_active ?? "-"}</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Unit Renovation</div>
          <div className="stat-value">{stats?.unit_renovation ?? "-"}</div>
        </div>
      </div>


        {/* TABS */}
        <div className="adm-tabs">
          <button
            className={`tab ${tab === "bookings" ? "active" : ""}`}
            onClick={() => setTab("bookings")}
          >
            Booking
          </button>
          <button
            className={`tab ${tab === "units" ? "active" : ""}`}
            onClick={() => setTab("units")}
          >
            Unit Manager
          </button>
        </div>

        {/* BOOKINGS TAB */}
        {tab === "bookings" && (
          <div className="adm-card">
            <div className="filters">
              <div className="field">
                <label>Cari</label>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="kode / nama / email / kamar / unit"
                />
              </div>

              <div className="field">
                <label>Filter Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">Semua</option>
                  <option value="pending">pending</option>
                  <option value="paid">paid</option>
                  <option value="cancelled">cancelled</option>
                </select>
              </div>
            </div>

            <div className="table-head">
              <h2>Daftar Booking</h2>
              <div className="pill">Total: {filteredBookings.length}</div>
            </div>

            <div className="table">
              <div className="row header">
                <div>Kode</div>
                <div>User</div>
                <div>Kamar</div>
                <div>Unit</div>
                <div>Periode</div>
                <div>Total</div>
                <div>Status</div>
                <div>Aksi</div>
              </div>

              {loading ? (
                <div className="empty">Loading...</div>
              ) : filteredBookings.length === 0 ? (
                <div className="empty">Data booking kosong / tidak ditemukan.</div>
              ) : (
                filteredBookings.map((b) => (
                  <div className="row" key={b.id}>
                    <div className="code">{b.booking_code}</div>

                    <div>
                      <div className="uname">{b.user?.name || "-"}</div>
                      <div className="uemail">{b.user?.email || "-"}</div>
                    </div>

                    <div>{b.room?.name || b.room?.type || "-"}</div>

                    <div className="unit">{b.room_unit?.room_number || "-"}</div>

                    <div className="period">
                      <div>{b.checkin}</div>
                      <div>→ {b.checkout}</div>
                    </div>

                    <div>Rp {fmtRp(b.total_price)}</div>

                    <div>
                      <span className={`status ${String(b.status || "").toLowerCase()}`}>
                        {String(b.status || "-").toUpperCase()}
                      </span>
                    </div>

                    <div className="aksi">
                      <button className="btn gold" onClick={() => setSelected(b)}>
                        Detail
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* UNITS TAB */}
        {tab === "units" && (
          <div className="adm-card">
            <div className="units-top">
              <div className="field">
                <label>Pilih Kamar</label>
                <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name || r.type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Tambah Stok</label>
                <div className="inline">
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                  />
                  <button className="btn gold" onClick={addStock}>
                    Tambah
                  </button>
                </div>
                <small className="hint">
                  Auto nomor: Standard 101+, Deluxe 201+, Suite 251+
                </small>
              </div>

              <div className="counts">
                <div className="pill">Total: {unitCounts?.total ?? "-"}</div>
                <div className="pill">Available: {unitCounts?.available ?? "-"}</div>
                <div className="pill">Renovation: {unitCounts?.renovation ?? "-"}</div>
                <div className="pill">Active: {unitCounts?.active ?? "-"}</div>
                <div className="pill">Inactive: {unitCounts?.inactive ?? "-"}</div>
              </div>
            </div>

            <div className="units-table">
              <div className="urow uhead">
                <div>Nomor</div>
                <div>Status</div>
                <div>Active</div>
                <div>Catatan</div>
                <div>Aksi</div>
              </div>

              {units.length === 0 ? (
                <div className="empty">Unit belum ada. Tambah stok dulu.</div>
              ) : (
                units.map((u) => (
                  <div className="urow" key={u.id}>
                    <div className="unum">{u.room_number}</div>

                    <div>
                      <span className={`badge ${u.status}`}>
                        {u.status === "renovation" ? "RENOVASI" : "AVAILABLE"}
                      </span>
                    </div>

                    <div>
                      <span className={`badge ${u.is_active ? "on" : "off"}`}>
                        {u.is_active ? "ACTIVE" : "INACTIVE"}
                      </span>
                    </div>

                    <div className="note">{u.note || "-"}</div>

                    <div className="uaksi">
                      <button
                        className="btn ghost"
                        onClick={() => updateUnit(u.id, { status: "available", is_active: true, note: null })}
                      >
                        Set Available
                      </button>

                      <button
                        className="btn ghost"
                        onClick={() => {
                          const reason = window.prompt("Alasan renovasi? (misal: AC rusak)");
                          updateUnit(u.id, { status: "renovation", note: reason || "Renovasi" });
                        }}
                      >
                        Renovasi
                      </button>

                      <button
                        className="btn danger"
                        onClick={() => {
                          if (window.confirm(`Hapus unit ${u.room_number}?`)) deleteUnit(u.id);
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* DETAIL MODAL */}
      {selected && (
        <div className="modal-bg" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="mhead">
              <h3>Detail Booking</h3>
              <button className="mx" onClick={() => setSelected(null)}>
                ✕
              </button>
            </div>

            <div className="mbody">
              <div className="grid">
                <div>
                  <b>Kode</b>
                  <div>{selected.booking_code}</div>
                </div>
                <div>
                  <b>Status</b>
                  <div>{selected.status}</div>
                </div>

                <div>
                  <b>User</b>
                  <div>{selected.user?.name || "-"}</div>
                </div>
                <div>
                  <b>Email</b>
                  <div>{selected.user?.email || "-"}</div>
                </div>

                <div>
                  <b>Kamar</b>
                  <div>{selected.room?.name || selected.room?.type || "-"}</div>
                </div>
                <div>
                  <b>Unit</b>
                  <div>{selected.room_unit?.room_number || "-"}</div>
                </div>

                <div>
                  <b>Checkin</b>
                  <div>{selected.checkin}</div>
                </div>
                <div>
                  <b>Checkout</b>
                  <div>{selected.checkout}</div>
                </div>

                <div>
                  <b>Total</b>
                  <div>Rp {fmtRp(selected.total_price)}</div>
                </div>
              </div>

              <div className="mfooter">
                <button className="btn ghost" onClick={() => setSelected(null)}>
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
