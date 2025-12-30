import { useEffect, useState } from "react";

export default function CoverGate({ onOpen }) {
  const [isClicked, setIsClicked] = useState(false);
  
  // MENGAMBIL PARAMETER NAMA TAMU & MEMBERSIHKAN TANDA '+'
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to")?.replace(/\+/g, " ") || "Tamu Undangan";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const handleOpen = () => {
    setIsClicked(true);
    // Delay 1 detik agar animasi fade-out selesai sebelum pindah ke konten utama
    setTimeout(() => {
      onOpen();
    }, 1000);
  };

  return (
    <section 
      className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-center px-8 transition-all duration-1000 ease-in-out ${
        isClicked ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Cinematic */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1111_0%,_#000000_100%)] z-0"></div>

      {/* Konten Atas: Nama Mempelai */}
      <div className="relative z-10 mb-20 animate-fadeInDown">
        <p className="text-[10px] tracking-[0.8em] text-zinc-500 font-light uppercase mb-6 opacity-80" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          A Wedding Moment
        </p>
        <h2 
          className="text-6xl md:text-7xl font-normal text-white tracking-[0.1em] uppercase leading-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Zain <span className="text-[#E50914] mx-2">&</span> Linda
        </h2>
        <div className="h-[1px] w-12 bg-red-600 mx-auto mt-8 shadow-[0_0_10px_#E50914]"></div>
      </div>

      {/* Konten Tengah: Nama Tamu Khusus */}
      <div className="relative z-10 mb-14 animate-fadeInUp">
        <p className="text-[11px] tracking-[0.3em] text-zinc-500 font-light uppercase mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          Special Guest
        </p>
        <h1 
          className="text-3xl md:text-4xl font-light text-white italic tracking-wide"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {guest}
        </h1>
      </div>

      {/* Konten Bawah: Tombol Play ala Netflix */}
      <div className="relative z-10 flex flex-col items-center gap-10 w-full">
        <button
          onClick={handleOpen}
          className="relative flex items-center justify-center gap-4 px-12 py-3.5
            font-medium uppercase tracking-[0.4em] text-[10px] transition-all duration-700 rounded-sm
            bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.1)]
            hover:bg-[#E50914] hover:text-white hover:shadow-[0_0_40px_rgba(229,9,20,0.6)]
            active:scale-95"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M8 5v14l11-7z" />
          </svg>
          Buka Undangan
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;700&family=Cormorant+Garamond:ital,wght@1,300;1,400&family=Bebas+Neue&display=swap');
        
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInDown { animation: fadeInDown 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fadeInUp { animation: fadeInUp 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards; opacity: 0; }
      ` }} />
    </section>
  );
}