'use client'

import React from 'react'

export default function AdminHomePage() {
  const adminName = 'Admin'

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <section className="mb-8">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
            Selamat datang, {adminName}! 👋
          </h1>
          <p className="text-lg text-gray-700">
            Kelola toko Anda dengan mudah dari sini
          </p>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Total Produk</h3>
            <p className="text-3xl font-bold text-indigo-600">0</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Pesanan Hari Ini</h3>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Pengguna Aktif</h3>
            <p className="text-3xl font-bold text-purple-600">0</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Penjualan Bulan Ini</h3>
            <p className="text-3xl font-bold text-orange-600">Rp 0</p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Tindakan Cepat</h2>
            <div className="space-y-2">
              <a href="/admin/product/add" className="block p-3 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition text-center">
                + Tambah Produk
              </a>
              <a href="/admin/product" className="block p-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-center">
                Kelola Produk
              </a>
            </div>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Info Penting</h2>
            <p className="text-gray-600">
              Periksa inventaris secara berkala dan perbarui harga produk sesuai kebutuhan.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
