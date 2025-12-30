// src/components/Closing.jsx
import React from "react";

export default function Closing() {
  return (
    // pb-4 agar jarak ke footer di bawahnya sangat dekat
    <section className="bg-black px-6 pt-0 pb-4 text-center -mt-1" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
      
      {/* Garis pemisah yang sangat tipis dan pendek */}
      <div className="w-8 h-[1px] bg-zinc-800 mx-auto mb-10"></div>

      <div className="space-y-4">
        
        {/* Teks pembuka kecil */}
        <p className="font-roboto italic text-[10px] text-zinc-500 uppercase tracking-[0.2em]">
          Thank you for being part of our story
        </p>

        {/* Nama Mempelai: Reguler & Elegan */}
        <h2 className="text-2xl font-normal text-white tracking-[0.3em] uppercase opacity-90">
          Zain <span className="text-red-600">&</span> Linda
        </h2>

        {/* Quote Minimalis */}
        <div className="max-w-[260px] mx-auto pt-2">
          <p className="font-roboto italic text-[11px] leading-relaxed text-zinc-400 opacity-70">
            “Cinta bukan tentang menemukan seseorang yang sempurna,  
            tapi melihat seseorang dengan cara yang sempurna.”
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;1,300&display=swap');
        .font-roboto { font-family: 'Roboto', sans-serif; }
      ` }} />
    </section>
  );
}