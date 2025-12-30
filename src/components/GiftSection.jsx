// src/components/GiftSection.jsx
import React, { useState } from "react";
import bca from "../assets/banks/bca.jpeg";
import bri from "../assets/banks/bsi.jpeg";

export default function GiftSection() {
  const [showGifts, setShowGifts] = useState(false);

  const bankData = [
    {
      logo: bca,
      name: "BCA",
      number: "2490557345",
      owner: "Ahmad Zainur Rofikin",
    },
    {
      logo: bri,
      name: "BSI",
      number: "7187972951",
      owner: "Linda Setiana",
    },
  ];

  const copyToClipboard = (num) => {
    navigator.clipboard.writeText(num);
    alert("Nomor rekening berhasil disalin!");
  };

  return (
    // Menggunakan pt-0 dan -mt-1 agar menempel sempurna dengan komponen di atasnya
    <section className="py-12 pt-0 px-6 bg-black text-center -mt-1" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
      
      {/* Garis pemisah halus ala Netflix agar transisi tidak kaku */}
      <hr className="border-zinc-900 mb-12 opacity-50" />

      <h2 className="text-xl text-red-600 tracking-[0.3em] uppercase mb-4">
        Wedding Gift
      </h2>
      
      <p className="font-roboto italic text-[11px] text-gray-400 mb-8 max-w-[280px] mx-auto leading-relaxed">
        Doa restu Anda adalah hadiah terindah bagi kami, namun jika Anda ingin memberikan tanda kasih, silakan melalui kanal di bawah ini:
      </p>

      {/* TOMBOL UTAMA */}
      {!showGifts ? (
        <button
          onClick={() => setShowGifts(true)}
          className="bg-white text-black text-[10px] tracking-[0.2em] px-10 py-3 rounded-sm hover:bg-red-600 hover:text-white transition-all duration-500 uppercase font-bold shadow-lg"
        >
          Kirim Hadiah
        </button>
      ) : (
        <div className="space-y-3 animate-fadeIn max-w-sm mx-auto">
          {bankData.map((bank, index) => (
            <div 
              key={index}
              className="bg-zinc-900/30 border border-zinc-800/50 p-6 rounded-2xl flex flex-col items-center group transition-all duration-500 hover:border-red-600/20"
            >
              <img src={bank.logo} className="h-5 object-contain mb-4 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
              
              <div className="flex items-center gap-3 mb-1">
                <span className="font-sans text-base tracking-widest text-zinc-200 font-light">
                  {bank.number}
                </span>
                
                {/* TOMBOL SALIN KECIL SEKALI */}
                <button 
                  onClick={() => copyToClipboard(bank.number)}
                  className="text-[7px] uppercase tracking-tighter bg-zinc-800 text-zinc-500 px-2 py-1 rounded-[2px] hover:bg-zinc-200 hover:text-black transition-all"
                >
                  Salin
                </button>
              </div>

              <p className="font-sans text-[9px] text-zinc-500 uppercase tracking-[0.2em] mt-1 font-light">
                a.n {bank.owner}
              </p>
            </div>
          ))}
          
          <button 
            onClick={() => setShowGifts(false)}
            className="text-[8px] text-zinc-700 uppercase tracking-[0.4em] mt-6 hover:text-red-600 transition-colors py-2"
          >
            — Close —
          </button>
        </div>
      )}

      {/* Global Style tetap sama */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;1,300&display=swap');
        .font-roboto { font-family: 'Roboto', sans-serif; }
        .animate-fadeIn {
          animation: fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      ` }} />
    </section>
  );
}