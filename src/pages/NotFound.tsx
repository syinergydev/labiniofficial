import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="grid min-h-[70svh] place-items-center bg-mist px-5 pt-28 text-center">
      <div>
        <h1 className="h-display">Halaman tidak ditemukan</h1>
        <p className="lead mx-auto mt-4 max-w-md">Alamat yang Anda buka tidak tersedia. Kembali ke beranda atau lihat daftar produk.</p>
        <div className="mt-7 flex justify-center gap-3"><Link to="/" className="btn btn-primary">Ke Beranda</Link><Link to="/produk" className="btn btn-ghost">Lihat Produk</Link></div>
      </div>
    </section>
  );
}
