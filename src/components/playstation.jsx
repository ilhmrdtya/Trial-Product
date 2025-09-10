import React, { useState, useEffect } from "react";

const Playstation = () => {
  const [playstations, setPlaystations] = useState(() => {
    const saved = localStorage.getItem("playstations");
    return saved ? JSON.parse(saved) : [];
  });

  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("playstations", JSON.stringify(playstations));
  }, [playstations]);

  const savePlaystation = () => {
    if (!nama.trim() || !harga.trim()) {
      alert("Nama dan Harga tidak boleh kosong");
      return;
    }
    if (isNaN(harga) || Number(harga) <= 0) {
      alert("Harga harus berupa angka lebih dari 0");
      return;
    }

    if (editId) {
      // Update
      setPlaystations(
        playstations.map((p) =>
          p.id === editId ? { ...p, nama, harga: Number(harga) } : p
        )
      );
      setEditId(null);
    } else {
      // Tambah baru
      const newId =
        playstations.length === 0
          ? 1
          : Math.max(...playstations.map((p) => p.id)) + 1;

      setPlaystations([...playstations, { id: newId, nama, harga: Number(harga) }]);
    }

    setNama("");
    setHarga("");
  };

  const deletePlaystation = (id) => {
    if (window.confirm("Yakin ingin menghapus PlayStation ini?")) {
      setPlaystations(playstations.filter((p) => p.id !== id));
      if (editId === id) {
        setEditId(null);
        setNama("");
        setHarga("");
      }
    }
  };

  const editPlaystation = (p) => {
    setEditId(p.id);
    setNama(p.nama);
    setHarga(p.harga);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-purple-700">PlayStation</h2>

      <form
        className="mb-6 bg-white p-4 rounded shadow max-w-md flex flex-col gap-4"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          placeholder="Nama PlayStation"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="number"
          placeholder="Harga Sewa / Jam"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          type="button"
          onClick={savePlaystation}
          className="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-600 transition"
        >
          {editId ? "Simpan" : "Tambah"}
        </button>
      </form>

      <div className="bg-white rounded shadow overflow-x-auto w-full">
        <table className="w-full text-left border-collapse min-w-[500px]">
          <thead>
            <tr className="bg-purple-200">
              <th className="p-3 border border-gray-300">ID</th>
              <th className="p-3 border border-gray-300">Nama PlayStation</th>
              <th className="p-3 border border-gray-300">Harga Sewa / Jam</th>
              <th className="p-3 border border-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {playstations.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-3 text-center text-gray-500">
                  Data PlayStation kosong
                </td>
              </tr>
            ) : (
              playstations.map((p) => (
                <tr key={p.id} className="hover:bg-purple-50 transition">
                  <td className="border p-3">{p.id}</td>
                  <td className="border p-3">{p.nama}</td>
                  <td className="border p-3">Rp {p.harga}</td>
                  <td className="border p-3 flex gap-2">
                    <button
                      onClick={() => editPlaystation(p)}
                      className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-300 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deletePlaystation(p.id)}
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

export default Playstation;
