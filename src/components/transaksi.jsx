import React from "react";

const Transaksi = () => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Transaksi Rental</h2>

      {/* Form input */}
      <form className="mb-6 bg-white p-4 rounded shadow max-w-md">
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="pelanggan">
            Pelanggan
          </label>
          <select
            id="pelanggan"
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
          >
            <option>Pilih pelanggan</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="playstation">
            PlayStation
          </label>
          <select
            id="playstation"
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
          >
            <option>Pilih playstation</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="durasi">
            Durasi (jam)
          </label>
          <input
            id="durasi"
            type="number"
            placeholder="Durasi sewa"
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
          />
        </div>

        <button
          type="button"
          className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded"
        >
          Simpan
        </button>
      </form>

      {/* Tabel */}
      <div className="bg-white rounded shadow overflow-x-auto max-w-4xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border border-gray-300">ID</th>
              <th className="p-3 border border-gray-300">Pelanggan</th>
              <th className="p-3 border border-gray-300">PlayStation</th>
              <th className="p-3 border border-gray-300">Durasi (jam)</th>
              <th className="p-3 border border-gray-300">Total Harga</th>
              <th className="p-3 border border-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="6" className="p-3 text-center text-gray-500">
                Data transaksi kosong
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transaksi;
