"use client";

import { useState, useRef, useEffect, Suspense } from "react";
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
  const targetDate = new Date("2026-12-31T14:00:00+08:00").getTime();


  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // Format angka agar selalu 2 digit (misal: 9 menjadi 09)
  const formatTime = (num: number) => String(num).padStart(2, "0");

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
      audioRef.current.play().catch();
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
      {/* Cover / Sampul Depan */}
      <AnimatePresence>
        {!isOpen && (
          <motion.section
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between py-14 px-6 text-center bg-cover bg-center"
            style={{ backgroundImage: "url('/foto_4.jpg')" }}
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
        style={{ backgroundImage: "url('/foto_1.jpg')" }}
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

      <section className="max-w-4xl mx-auto px-6 py-20 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-65 h-72 rounded-full overflow-hidden shadow-md mb-6 border-4 border-[var(--bg-primary)]">
              <img
              src="/Pria.jpg"
              alt="Mempelai Pria"
              className="w-full h-full object-cover object-top" 
              >
              </img>
            </div>
            <h3 className="text-4xl font-kaushan text-[#c5b595] mb-1">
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
              className="w-full h-full object-cover object-top" 
              >
              </img>
            </div>
            <h3 className="text-4xl font-kaushan text-[#c5b595] mb-1">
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

      <section
        className="relative w-full py-20 px-6 bg-cover bg-center text-center overflow-hidden"
        style={{ backgroundImage: "url('/foto_3.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#f7f2e8]/80 backdrop-blur-[2px]"/>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-full max-w-md px-8 py-12 rounded-2xl bg-white/45 backdrop-blur-md border border-white/60 shadow-sm mb-14">
            <h3 className="text-2xl font-serif tracking-widest text-neutral-800 uppercase mb-6">
              Pawiwahan
            </h3>

            <div className="space-y-1.5 text-sm italic text-neutral-700 mb-6 font-serif">
              <p>Kamis, 31 Desember 2026</p>
              <p>14:00 WITA – Selesai</p>
            </div>

            <div className="space-y-1 text-sm italic text-neutral-700 mb-8 font-serif">
              <p>Bertempat di</p>
              <p className="text-base font-medium not-italic text-neutral-800">
                Abang, Karangasem, Bali
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/GBuD34uwvCrD8gDG6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-7 py-2.5 rounded-full bg-[#b89f6d] text-white text-xs font-medium tracking-wider uppercase shadow-sm hover:opacity-90 transition"
            >
              Map Lokasi Acara
            </a>
          </div>

          {/* Kalimat Penutup & Keluarga Besar */}
          <div className="space-y-5 font-serif italic text-neutral-800">
            <p className="text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila
              Bapak/Ibu/Saudara/i, berkenan hadir untuk memberikan doa restu.
            </p>
            <p className="text-sm md:text-base">
              Atas kehadiran dan doa restunya kami ucapkan terimakasih
            </p>

            <div className="pt-4 space-y-1 not-italic font-serif">
              <p className="text-sm font-semibold italic mb-2">
                Kami yang berbahagia
              </p>
              <p className="text-base font-semibold">Kel. I Nyoman Zilong</p>
              <p className="text-sm">&amp;</p>
              <p className="text-base font-semibold">Kel. I Gede Lance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Countdown / Hari Bahagia */}
      <section className="w-full py-20 px-6 bg-[#f6efe2] text-center">
        <h2 className="text-5xl md:text-6xl font-kaushan text-neutral-800 mb-12">
          Hari Bahagia
        </h2>

        <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {/* Hari */}
          <div className="bg-[#baa46d] text-white rounded-2xl py-8 px-4 shadow-sm">
            <p className="text-4xl md:text-5xl font-serif mb-2">
              {formatTime(timeLeft.days)}
            </p>
            <p className="text-sm md:text-base font-serif tracking-wide">Hari</p>
          </div>

          {/* Jam */}
          <div className="bg-[#baa46d] text-white rounded-2xl py-8 px-4 shadow-sm">
            <p className="text-4xl md:text-5xl font-serif mb-2">
              {formatTime(timeLeft.hours)}
            </p>
            <p className="text-sm md:text-base font-serif tracking-wide">Jam</p>
          </div>

          {/* Menit */}
          <div className="bg-[#baa46d] text-white rounded-2xl py-8 px-4 shadow-sm">
            <p className="text-4xl md:text-5xl font-serif mb-2">
              {formatTime(timeLeft.minutes)}
            </p>
            <p className="text-sm md:text-base font-serif tracking-wide">Menit</p>
          </div>

          {/* Detik */}
          <div className="bg-[#baa46d] text-white rounded-2xl py-8 px-4 shadow-sm">
            <p className="text-4xl md:text-5xl font-serif mb-2">
              {formatTime(timeLeft.seconds)}
            </p>
            <p className="text-sm md:text-base font-serif tracking-wide">Detik</p>
          </div>
        </div>
      </section>

      <section className="w-full py-16 px-6 bg-white flex justify-center">
        <div className="w-full max-w-lg rounded-3xl overflow-hidden shadow-md bg-[#e5ddca]">
          <div className="relative w-full h-80 sm:h-96">
            <img
              src="/foto_5.webp"
              alt="Agus & Dewik"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#e5ddca] via-[#e5ddca]/70 to-transparent" />
          </div>
          <div className="px-6 sm:px-8 pb-10 pt-2 text-center font-serif text-neutral-800 space-y-4">
            <p className="text-sm sm:text-base italic leading-relaxed">
              Ihaiva stam ma vi yaustam, visvam ayur vyasnutam, kridantau putrair
              naptrbhih, modamanau sve grhe.
            </p>
            <p className="text-base sm:text-lg font-semibold italic">
              (Rg Veda X.85.42)
            </p>
            <p className="text-sm sm:text-base italic leading-relaxed text-neutral-700">
              Wahai pasangan suami-istri, semoga kalian tetap bersatu dan tidak pernah
              terpisahkan. Semoga kalian mencapai hidup penuh kebahagiaan, tinggal di
              rumah yang penuh kegembiraan bersama seluruh keturunanmu.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-20 px-6 bg-white text-center">
        <h2 className="text-5xl md:text-6xl font-kaushan text-neutral-800 mb-14">
          Momen Bahagia
        </h2>
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-3 md:gap-4">
          <div className="aspect-square overflow-hidden rounded-xl shadow-md">
            <img
              src="/foto_3.jpg"
              alt="Momen Bahagia 1"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-md">
            <img
              src="/foto_1.jpg"
              alt="Momen Bahagia 2"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-md">
            <img
              src="/foto_2.webp"
              alt="Momen Bahagia 3"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-md">
            <img
              src="/Pria.jpg"
              alt="Momen Bahagia 4"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-md">
            <img
              src="/foto_4.jpg"
              alt="Momen Bahagia 5"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-md">
            <img
              src="/Wanita.jpg"
              alt="Momen Bahagia 6"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        </div>

      </section>
      
      {/* Amplop Digital */}
      <section className="w-full p-8 rounded-2xl bg-[var(--bg-card)] shadow-sm border border-black/5 flex flex-col items-center text-center">
        <h2 className="text-5xl md:text-6xl font-kaushan text-center text-neutral-800 mb-10">
          Wedding Gift
        </h2>
        <p className="text-sm sm:text-base italic leading-relaxed text-neutral-700 mb-8">
          Tanpa mengurangi rasa hormat, bagi tamu yang ingin mengirimkan tanda kasih melalui transfer, berikut informasi rekening kami
        </p>
        <div className="w-full max-w-md px-8 py-12 rounded-2xl bg-white/45 backdrop-blur-md border border-white/60 shadow-sm text-center space-y-3">
          <h3 className="text-xl font-serif">Amplop Digital</h3>
          <p className="text-sm text-[var(--text-muted)]">Bank BCA — Agus &amp; Dewik</p>
          <p className="text-xl font-mono font-semibold tracking-wider">1234567890</p>
          <button
            onClick={copyAccount}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--accent)] text-white text-sm cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Nomor Disalin!" : "Salin Rekening"}
          </button>
        </div>
      </section>

      <section className="w-full p-8 rounded-2xl bg-[var(--bg-card)] shadow-sm border border-black/5 flex flex-col items-center text-center">
        <h2 className="mt-15 text-5xl md:text-6xl font-kaushan text-center text-neutral-800 mb-10">
          Matur Sukseme
        </h2>
      </section>
      <footer className="w-full py-10 px-6 bg-[#f6efe2] text-center border-t border-black/5">
        <p className="text-xs font-serif text-neutral-600 tracking-wide">
          Dibuat dengan <span className="text-red-500">❤</span> oleh{" "}
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-neutral-800 hover:text-[#baa46d] transition underline underline-offset-4 decoration-[#baa46d]/60"
          >
            Agus Darmayoga
          </a>
        </p>
        <p className="text-[11px] text-neutral-400 mt-1.5 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Undangan Digital
        </p>
      </footer>

      {/* Tombol Musik Mengambang */}
      <audio ref={audioRef} src="/bidadari.mp3" loop preload="auto" />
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