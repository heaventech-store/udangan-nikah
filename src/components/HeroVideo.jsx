export default function HeroVideo() {
  return (
    <section className="w-full bg-black flex flex-col items-center" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
      
      {/* 1. CONTAINER VIDEO (RASIO 4:3) */}
      <div className="relative w-full aspect-[4/3] bg-zinc-900 overflow-hidden">
        <video
          autoPlay
          loop
          playsInline
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
      </div>

      {/* 2. AREA TEKS (DI BAWAH VIDEO) */}
      <div className="w-full px-6 py-4 flex flex-col items-start">
        
        {/* Logo W & Documenter */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-red-600 text-2xl font-black">W</span>
          <p className="text-[10px] tracking-[0.5em] text-gray-400 font-bold uppercase mt-1">
            Documentary
          </p>
        </div>

        {/* Judul: Zain & Linda (Font Biasa/Reguler, Putih) */}
        <h1 className="font-sans text-2xl font-light text-white tracking-wide mb-3">
          Zain & Linda: Menjadi Kita
        </h1>

        {/* Metadata: 100% Match dll */}
        <div className="flex items-center gap-3 text-[10px] font-bold tracking-wider mb-5">
          <span className="text-green-500 font-sans">100% Match</span>
          <span className="text-gray-400">2026</span>
          <span className="border border-gray-700 px-1 py-[0px] text-gray-400 rounded-[2px] text-[8px]">HD</span>
          <span className="text-gray-400 uppercase tracking-tighter">Limited Series</span>
        </div>

        {/* Coming Soon Badge (Rounding Merah) */}
        <div className="bg-[#E50914] text-white px-4 py-1.5 rounded-full mb-6 inline-flex items-center gap-2 shadow-lg shadow-red-900/20">
            <span className="text-[11px] font-black uppercase tracking-widest">
                Coming Soon • Jum'at, 16 Januari 2026
            </span>
        </div>

        {/* Deskripsi Pertemuan (Font Sans untuk keterbacaan) */}
        <div className="space-y-2 mb-2">
            <p className="font-sans text-[13px] leading-relaxed text-white-300 opacity-90 text-left">
                Di antara waktu yang pernah saling melewatkan, dua hati berjalan tanpa saling menyapa. Hingga takdir memutar kembali ceritanya, Mempertemukan mereka untuk memulai "Awal dari kisah selamanya"
            </p>

            {/* Kutipan Ayat Al-Qur'an */}
<div className="pt-4 border-t border-zinc-800">
  {/* Ayat Arab */}
  <p
    className="
      text-[14px]
      leading-loose
      text-zinc-300
      text-right
      italic
    "
    style={{
      fontFamily:
        '"Traditional Arabic","Arabic Typesetting","Geeza Pro","Segoe UI","Tahoma",serif',
      direction: "rtl",
    }}
  >
    وَأَنكِحُوا الْأَيَامَىٰ مِنكُمْ وَالصَّالِحِينَ مِنْ عِبَادِكُمْ
    وَإِمَائِكُمْ ۚ إِن يَكُونُوا فُقَرَاءَ يُغْنِهِمُ اللَّهُ مِن
    فَضْلِهِ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ
  </p>

  {/* Terjemahan */}
  <p className="mt-2 text-[11px] leading-relaxed text-gray-500 italic text-left font-sans">
    “Dan nikahkanlah orang-orang yang masih membujang di antara kamu, dan juga
    orang-orang yang layak (menikah) dari hamba sahayamu yang laki-laki dan
    perempuan. Jika mereka miskin, Allah akan memberi kemampuan kepada mereka
    dengan karunia-Nya. Dan Allah Mahaluas (pemberian-Nya), Maha Mengetahui." (QS. An-Nur (24): 32)
  </p>
</div>


        </div>
      </div>
    </section>
  )
}