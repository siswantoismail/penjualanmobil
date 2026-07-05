import "./App.css";

function App() {
  const cars = [
    {
      id: 1,
      name: "Toyota Fortuner",
      year: 2024,
      price: "Rp 580.000.000",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      transmission: "Automatic",
      fuel: "Diesel",
    },
    {
      id: 2,
      name: "Honda CR-V",
      year: 2024,
      price: "Rp 739.000.000",
      image:
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
      transmission: "Automatic",
      fuel: "Bensin",
    },
    {
      id: 3,
      name: "Mitsubishi Pajero Sport",
      year: 2024,
      price: "Rp 620.000.000",
      image:
        "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80",
      transmission: "Automatic",
      fuel: "Diesel",
    },
    {
      id: 4,
      name: "Hyundai Stargazer X",
      year: 2024,
      price: "Rp 335.000.000",
      image:
        "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      transmission: "CVT",
      fuel: "Bensin",
    },
    {
      id: 5,
      name: "Toyota Avanza",
      year: 2024,
      price: "Rp 280.000.000",
      image:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      transmission: "Manual",
      fuel: "Bensin",
    },
    {
      id: 6,
      name: "Suzuki XL7",
      year: 2024,
      price: "Rp 310.000.000",
      image:
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
      transmission: "Automatic",
      fuel: "Bensin",
    },
  ];

  const features = [
    {
      title: "Mobil Berkualitas",
      desc: "Kami menyediakan mobil baru dan bekas pilihan dengan kondisi terbaik dan siap pakai.",
      icon: "🚗",
    },
    {
      title: "Proses Cepat",
      desc: "Pembelian cash maupun kredit diproses dengan mudah, cepat, dan transparan.",
      icon: "⚡",
    },
    {
      title: "Harga Kompetitif",
      desc: "Dapatkan penawaran harga terbaik dengan promo menarik setiap bulan.",
      icon: "💰",
    },
  ];

  const testimonials = [
    {
      name: "Andi Pratama",
      text: "Pelayanannya sangat ramah dan proses kreditnya cepat. Mobil yang saya terima juga sesuai ekspektasi.",
    },
    {
      name: "Rina Abdullah",
      text: "Tampilan showroom modern, pilihan mobil banyak, dan harganya bersaing. Sangat puas.",
    },
    {
      name: "Fajar Rahman",
      text: "Recommended untuk yang cari mobil keluarga. Admin responsif dan sangat membantu.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide text-red-500">
              AutoDrive
            </h1>
            <p className="text-xs text-slate-400">Showroom Mobil Modern</p>
          </div>

          <nav className="hidden gap-8 md:flex">
            <a
              href="#home"
              className="text-sm text-slate-300 transition hover:text-red-400"
            >
              Beranda
            </a>
            <a
              href="#mobil"
              className="text-sm text-slate-300 transition hover:text-red-400"
            >
              Mobil
            </a>
            <a
              href="#tentang"
              className="text-sm text-slate-300 transition hover:text-red-400"
            >
              Tentang
            </a>
            <a
              href="#testimoni"
              className="text-sm text-slate-300 transition hover:text-red-400"
            >
              Testimoni
            </a>
          </nav>

          <button className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold shadow-lg shadow-red-500/30 transition hover:bg-red-600">
            Hubungi Kami
          </button>
        </div>
      </header>

      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-red-950"
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80"
            alt="Hero Mobil"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
              Dealer Mobil Terpercaya
            </p>
            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              Temukan Mobil Impian Anda Dengan Gaya Modern
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              Kami menyediakan berbagai pilihan mobil keluarga, SUV, city car,
              hingga mobil premium dengan harga terbaik, proses cepat, dan
              pelayanan profesional.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#mobil"
                className="rounded-2xl bg-red-500 px-6 py-3 text-center font-semibold shadow-xl shadow-red-500/30 transition hover:bg-red-600"
              >
                Lihat Mobil
              </a>
              <a
                href="#tentang"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Tentang Kami
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <h3 className="text-2xl font-bold text-red-400">150+</h3>
                <p className="text-sm text-slate-300">Mobil Tersedia</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <h3 className="text-2xl font-bold text-red-400">500+</h3>
                <p className="text-sm text-slate-300">Pelanggan Puas</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <h3 className="text-2xl font-bold text-red-400">10+</h3>
                <p className="text-sm text-slate-300">Tahun Pengalaman</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-32 w-32 rounded-full bg-red-500/30 blur-3xl"></div>
            <div className="absolute -right-6 bottom-10 h-36 w-36 rounded-full bg-white/10 blur-3xl"></div>
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur">
              <img
                src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80"
                alt="Mobil showroom"
                className="h-[420px] w-full rounded-[24px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
            Kenapa Memilih Kami
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Solusi Tepat Untuk Pembelian Mobil Anda
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Kami menghadirkan pengalaman beli mobil yang nyaman, modern, dan
            terpercaya untuk semua kebutuhan kendaraan Anda.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="mb-4 text-4xl">{item.icon}</div>
              <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
              <p className="leading-7 text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="mobil" className="bg-slate-900/60 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
                Koleksi Mobil
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Pilihan Mobil Populer
              </h2>
            </div>
            <button className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10">
              Lihat Semua
            </button>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {cars.map((car) => (
              <div
                key={car.id}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 shadow-xl transition hover:-translate-y-1 hover:shadow-red-500/10"
              >
                <div className="overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold">{car.name}</h3>
                      <p className="text-sm text-slate-400">Tahun {car.year}</p>
                    </div>
                    <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300">
                      Ready
                    </span>
                  </div>

                  <div className="mb-5 grid grid-cols-2 gap-3 text-sm text-slate-300">
                    <div className="rounded-2xl bg-white/5 px-4 py-3">
                      Transmisi:{" "}
                      <span className="font-semibold">{car.transmission}</span>
                    </div>
                    <div className="rounded-2xl bg-white/5 px-4 py-3">
                      Bahan Bakar:{" "}
                      <span className="font-semibold">{car.fuel}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Harga</p>
                      <p className="text-xl font-extrabold text-red-400">
                        {car.price}
                      </p>
                    </div>
                    <button className="rounded-2xl bg-red-500 px-5 py-3 text-sm font-semibold shadow-lg shadow-red-500/20 transition hover:bg-red-600">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 rounded-[32px] border border-white/10 bg-gradient-to-r from-red-600 to-red-500 p-8 md:grid-cols-3 md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-100">
              Promo Spesial
            </p>
            <h2 className="mt-3 text-3xl font-black">
              Diskon Menarik Untuk Pembelian Bulan Ini
            </h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-red-50/90 leading-7">
              Dapatkan penawaran DP ringan, cicilan terjangkau, dan bonus
              aksesoris untuk pembelian mobil tertentu. Segera hubungi tim kami
              untuk informasi promo terbaru.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <button className="rounded-2xl bg-white px-6 py-3 font-bold text-red-600 transition hover:bg-red-50">
                Ambil Promo
              </button>
              <button className="rounded-2xl border border-white/40 px-6 py-3 font-bold text-white transition hover:bg-white/10">
                Konsultasi Gratis
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="testimoni" className="bg-slate-900/70 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
              Testimoni
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Apa Kata Pelanggan Kami
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <div className="mb-4 text-3xl text-red-400">★ ★ ★ ★ ★</div>
                <p className="leading-7 text-slate-300">“{item.text}”</p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-sm text-slate-400">Pelanggan AutoDrive</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950 px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-extrabold text-red-500">AutoDrive</h3>
            <p className="mt-4 max-w-md leading-7 text-slate-400">
              Showroom mobil modern yang menyediakan kendaraan berkualitas
              dengan pelayanan profesional, harga kompetitif, dan pengalaman
              pembelian yang nyaman.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-bold">Menu</h4>
            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="#home" className="hover:text-red-400">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#mobil" className="hover:text-red-400">
                  Mobil
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-red-400">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#testimoni" className="hover:text-red-400">
                  Testimoni
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-bold">Kontak</h4>
            <ul className="space-y-3 text-slate-400">
              <li>📍 Gorontalo, Indonesia</li>
              <li>📞 0812-3456-7890</li>
              <li>✉️ autodrive@email.com</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © 2026 AutoDrive. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
