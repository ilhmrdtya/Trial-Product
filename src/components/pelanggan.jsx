import React, { useState, useEffect } from "react";

const Pelanggan = () => {
  const [pelanggan, setPelanggan] = useState(() => {
    const saved = localStorage.getItem("pelanggan");
    return saved ? JSON.parse(saved) : [];
  });

  // State form input
  const [nama, setNama] = useState("");
  const [noHp, setNoHp] = useState("");
  const [email, setEmail] = useState("");

  // State edit
  const [editId, setEditId] = useState(null);

  // Simpan data ke localStorage
  useEffect(() => {
    localStorage.setItem("pelanggan", JSON.stringify(pelanggan));
  }, [pelanggan]);

  // Tambah atau update pelanggan
  const savePelanggan = () => {
    if (!nama.trim() || !noHp.trim() || !email.trim()) {
      alert("Nama, No HP, dan Email tidak boleh kosong");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Format email tidak valid");
      return;
    }

    if (editId) {
      // Update pelanggan
      setPelanggan(
        pelanggan.map((p) =>
          p.id === editId ? { ...p, nama, noHp, email } : p
        )
      );
      setEditId(null);
    } else {
      // Tambah pelanggan baru
      setPelanggan([...pelanggan, { id: Date.now(), nama, noHp, email }]);
    }

    setNama("");
    setNoHp("");
    setEmail("");
  };

  // Hapus pelanggan
  const deletePelanggan = (id) => {
    if (window.confirm("Yakin ingin menghapus pelanggan ini?")) {
      setPelanggan(pelanggan.filter((p) => p.id !== id));

      // Reset form jika sedang edit
      if (editId === id) {
        setEditId(null);
        setNama("");
        setNoHp("");
        setEmail("");
      }
    }
  };

  // Edit pelanggan
  const editPelanggan = (p) => {
    setEditId(p.id);
    setNama(p.nama);
    setNoHp(p.noHp);
    setEmail(p.email);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-purple-700">Pelanggan</h2>

      {/* Form Input */}
      <div className="mb-6 flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className="border p-2 rounded flex-1 min-w-[150px] focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="text"
          placeholder="No HP"
          value={noHp}
          onChange={(e) => setNoHp(e.target.value)}
          className="border p-2 rounded flex-1 min-w-[150px] focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded flex-1 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          onClick={savePelanggan}
          className="bg-purple-700 text-white px-5 py-2 rounded hover:bg-purple-600 transition"
        >
          {editId ? "Simpan" : "Tambah"}
        </button>
      </div>

      {/* Tabel Pelanggan */}
      <div className="overflow-x-auto border rounded-lg shadow-sm bg-white">
        <table className="w-full min-w-[600px] border-collapse">
          <thead>
            <tr className="bg-purple-200 text-left">
              <th className="border p-3">Nama</th>
              <th className="border p-3">No HP</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pelanggan.length === 0 ? (
              <tr>
                <td colSpan="4" className="border p-3 text-center text-gray-500">
                  Data pelanggan kosong
                </td>
              </tr>
            ) : (
              pelanggan.map((p) => (
                <tr key={p.id} className="hover:bg-purple-50 transition">
                  <td className="border p-3">{p.nama}</td>
                  <td className="border p-3">{p.noHp}</td>
                  <td className="border p-3">{p.email}</td>
                  <td className="border p-3 flex gap-2">
                    <button
                      onClick={() => editPelanggan(p)}
                      className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-300 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deletePelanggan(p.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-400 transition"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Pelanggan;
