import React from "react";
import "./../style/Dashboard.css";

const DashboardAdmin = () => {
  const data = JSON.parse(localStorage.getItem("booking")) || [];

  return (
    <div className="admin-container">
      <h2>Dashboard Admin</h2>

      <table>
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama</th>
            <th>Kamar</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((b, i) => (
            <tr key={i}>
              <td>{b.kode}</td>
              <td>{b.nama}</td>
              <td>{b.tipe}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardAdmin;
