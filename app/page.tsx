"use client";

import { useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, Calendar, Music, Pause, Copy, Check } from "lucide-react";

function WeddingContent() {

  // Ini adalah Parameter yang akan menangkap nama dari URL sebagai nama nantinya di awal (nama penerima undangan) //
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || "Tamu Undangan"; // Inilah yang mengambil jika pada akhir (to=) idak berisi nama, maka akan menampilkan "TAMU UNDANGAN" //


  // Ini untuk pengaturan //
  const [isOpen, setIsOpen] = useState(false);        // ini di gunakan untuk membuka undangan //
  const [isPlaying, setIsPlaying] = useState(false);  // Ini untuk memutar musik //
  const [copied, setCopied] = useState(false);        // Ini untuk menampilkan kalau sudah di copy pada no rek //
  const audioRef = useRef<HTMLAudioElement | null>(null);


  // Ini adalah code untuk mengatur jika tombol BUKA UNDANGAN di klik maka akan masuk ke tampilan berikutnya //
  const handleOpen = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };


  // Ini untuk mengatur jika musik di play atau di pause //
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };


  
  const copyAccount = () => {
    navigator.clipboard.writeText("1234567890");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* Musik Latar: taruh file music.mp3 di dalam folder public/ */}
      <audio ref={audioRef} src="/music.mp3" loop />

      {/* Cover / Sampul Depan */}
      <AnimatePresence>
        {!isOpen && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between py-14 px-6 text-center bg-cover bg-center"
            style={{ backgroundImage: "url('/cover.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/75" />
            <div className="relative z-10 text-white">
              <p className="text-3xl font-semibold font-serif uppercase tracking-[0.25em] text-white/85 mb-2">
                Undangan Pewiwahan
              </p>
              <h1 className="mt-20 text-5xl font-kaushan">Agus &amp; Dewik</h1>
            </div>
            <div className="relative z-10 flex flex-col items-center text-white">
              <p className="text-xs text-white/90 max-w-xs mb-3 leading-relaxed">
                Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i:
              </p>
              <div className="mb-5 px-6 py-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 min-w-[220px]">
                <p className="text-base font-semibold text-white">{guestName}</p>
              </div>
              <button
                onClick={handleOpen}
                className="px-8 py-3 rounded-full bg-[var(--accent)] text-white text-sm font-medium shadow-lg hover:opacity-90 transition cursor-pointer"
              >
                Buka Undangan
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="relative w-full h-screen flex flex-col items-center justify-end pb-28 px-6 text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/Awal.jpg')" }}
      >
        {/* Lapisan gelap tipis di bagian bawah agar teks putih terbaca */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <div className="relative z-10 text-white space-y-2">
          <h2 className="text-5xl md:text-6xl font-kaushan drop-shadow-md">
            Agus &amp; Dewik
          </h2>
          <p className="mt-10 text-lg md:text-xl font-serif tracking-wide drop-shadow">
            Melangsungkan Pawiwahan
          </p>
          <p className="text-sm md:text-base tracking-[0.2em] opacity-95 drop-shadow">
            31 / 12 / 2026
          </p>
        </div>
      </section>

      <div className="mt-1 max-w-lg mx-auto px-6 py-16 space-y-16 text-center">
        <section className="space-y-4 pt-8">
          <h1 className="text-5xl md:text-3xl font-kaushan drop-shadow-md">
            OM  SWASTYASTU
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            Atas Asung Kerta Wara Nugraha Ida Sang Hyang Widhi Wasa/Tuhan Yang Maha Esa kami bermaksud mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Pawiwahan (Pernikahan) Putra dan Putri kami.
          </p>  
        </section>
      </div>

      
      // Profil Mempelai //
      <section className="max-w-4xl mx-auto px-6 py-20 bg white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-65 h-72 rounded-full overflow-hidden shadow-md mb-6 border-4 border-[var(--bg-primary)]">
              <img
              src="/Pria.jpg"
              alt="Mempelai Pria"
              className="w-full h-full object-cover objec-top" 
              >
              </img>
            </div>
            <h3 className="text-4xl font-kauushan text-[#c5b595] mb-1">
              Agus
            </h3>
            <h4 className="text-sm font-serif font-semibold text-neutral-800 mb-3">
              I Gede Agus Nyamprut
            </h4>
            <p className="text-sm italic text-neutral-600 mb-2">
              Putra pertama dari pasangan
            </p>
            <p className="text-sm font-semibold text-neutral-800 leading-relaxed">
              I Nyoman Zilong <br />
              &amp; <br />
              Ni Ketut Freya Wati
            </p>
            <p className="text-sm text-neutral-500 mt-4">
              Karangasem, Bali
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-65 h-72 rounded-full overflow-hidden shadow-md mb-6 border-4 border-[var(--bg-primary)]">
              <img
              src="/Wanita.jpg"
              alt="Mempelai Wanita"
              className="w-full h-full object-cover objec-top" 
              >
              </img>
            </div>
            <h3 className="text-4xl font-kauushan text-[#c5b595] mb-1">
              Dewik
            </h3>
            <h4 className="text-sm font-serif font-semibold text-neutral-800 mb-3">
              Ni Made Dewik Sari
            </h4>
            <p className="text-sm italic text-neutral-600 mb-2">
              Putri kedua dari pasangan
            </p>
            <p className="text-sm font-semibold text-neutral-800 leading-relaxed">
              I Gede Lance <br />
              &amp; <br />
              Ni Kadek Oddeti
            </p>
            <p className="text-sm text-neutral-500 mt-4">
              Buleleng, Bali
            </p>
          </div>
        </div>
      </section>


      
        {/* Detail Acara */}
      <section className="p-8 rounded-2xl bg-[var(--bg-card)] shadow-sm border border-black/5 space-y-4">
        <Calendar className="w-6 h-6 mx-auto text-[var(--accent)]" />
        <h3 className="text-xl font-serif">Resepsi Pernikahan</h3>
        <p className="text-sm text-[var(--text-muted)]">
          Minggu, 20 Desember 2026 <br />
          Pukul 10.00 WITA – Selesai
        </p>
        <div className="pt-2 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
          <MapPin className="w-4 h-4 text-[var(--accent)]" />
          <span>Denpasar, Bali</span>
        </div>
        <a
          href="https://maps.google.com"
          target="_blank"
          className="inline-block mt-2 px-6 py-2 rounded-full border border-[var(--accent)] text-[var(--accent)] text-sm hover:bg-[var(--accent)] hover:text-white transition"
        >
          Lihat Lokasi
        </a>
      </section>
    

      {/* Amplop Digital */}
      <section className="p-8 rounded-2xl bg-[var(--bg-card)] shadow-sm border border-black/5 space-y-3">
        <h3 className="text-xl font-serif">Amplop Digital</h3>
        <p className="text-sm text-[var(--text-muted)]">Bank BCA — a.n. Raka Pratama</p>
        <p className="text-xl font-mono font-semibold tracking-wider">1234567890</p>
        <button
          onClick={copyAccount}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--accent)] text-white text-sm cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "Nomor Disalin!" : "Salin Rekening"}
        </button>
      </section>


      {/* Tombol Musik Mengambang */}
      {isOpen && (
        <button
          onClick={toggleMusic}
          aria-label="Toggle Music"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[var(--accent)] text-white shadow-lg cursor-pointer"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Music className="w-5 h-5" />}
        </button>
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <WeddingContent />
    </Suspense>
  );
}