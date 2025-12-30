// MENGIMPORT GAMBAR SECARA LANGSUNG

import fotoUtama from "../assets/images/foto-berdua.jpeg";

import fotoZain from "../assets/images/zain.jpg";

import fotoLinda from "../assets/images/linda.jpg";



export default function Story() {

  return (

    <section className="bg-black text-white px-6 pt-0 pb-12 flex flex-col items-start w-full overflow-hidden" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>

     

      {/* 1. SECTION BREAKING NEWS */}

      <div className="w-full mb-10">

        <p className="text-white text-sm tracking-[0.5em] uppercase mb-5 opacity-100 font-light text-center">

          Breaking News

        </p>

       

        <div className="group relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 transition-all duration-700 hover:ring-1 hover:ring-red-600/40 shadow-2xl">

          <img

            src={fotoUtama}

            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"

            alt="Main Story"

          />

        </div>



        <div className="mt-6 max-w-[95%] text-left">

          <p className="font-roboto italic text-[13px] leading-relaxed text-gray-400">

            Hallo!

            <br />

            Karena kalian adalah orang penting yang mengisi hari-hari kami,

            dengan penuh rasa bahagia kami ingin mengabarkan bahwa

            kami akan segera menikah 💍✨

            <br /><br />

            Untuk itu, kami akan sangat senang jika kalian berkenan

            menyaksikan dan merayakan hari bahagia kami bersama,

            sebagai bagian dari cerita yang akan selalu kami kenang.

            <br /><br />

            Dengan penuh cinta dan kebahagiaan,

            <br />

            Bride & Groom 💖

          </p>

        </div>

      </div>



      {/* 2. BRIDE AND GROOM (THE CAST) */}

      <div className="w-full mb-10 text-center">

        <p className="text-white text-xs tracking-[0.5em] uppercase mb-5 opacity-100 font-light text-center">BRIDE AND GROOM</p>



        <div className="grid grid-cols-2 gap-5 w-full">

          <div className="flex flex-col items-center group w-full text-center">

            <div className="w-full aspect-[5/6] overflow-hidden rounded-2xl bg-zinc-900 transition-all duration-700 group-hover:ring-1 group-hover:ring-red-600/40">

              <img src={fotoZain} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Zain" />

            </div>

            <div className="mt-5 px-1">

              <h4 className="text-[12px] font-normal text-white tracking-[0.1em] leading-tight min-h-[32px] flex items-center justify-center">

                Linda Setiana

              </h4>

              <p className="font-roboto italic text-[9px] text-gray-400 mt-2 leading-tight font-light">

                Putri dari Bapak Ali Maskhun <br/> & Ibu Sakdiyah

              </p>

            </div>

          </div>



          <div className="flex flex-col items-center group w-full text-center">

            <div className="w-full aspect-[5/6] overflow-hidden rounded-2xl bg-zinc-900 transition-all duration-700 group-hover:ring-1 group-hover:ring-red-600/40">

              <img src={fotoLinda} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Linda" />

            </div>

            <div className="mt-5 px-1">

              <h4 className="text-[12px] font-normal text-white tracking-[0.1em] leading-tight min-h-[32px] flex items-center justify-center">

                Ahmad Zainur Rofikin S.Kom

              </h4>

              <p className="font-roboto italic text-[9px] text-gray-400 mt-2 leading-tight font-light">

                 Putra dari Bapak Abdurrohman<br/> & Ibu Amaroh

              </p>

            </div>

          </div>

        </div>

      </div>



      {/* 3. WEDDING INFO: AKAD CENTER, WALIMATUL SIDE-BY-SIDE */}

      <div className="w-full flex flex-col pt-8 border-t border-zinc-900/50 font-sans">
      
        {/* AKAD NIKAH (CENTER) */}

        <div className="flex flex-col items-center text-center mb-10">

          <span className="text-red-600 text-[15px] tracking-[0.4em] uppercase font-bold mb-6">Main Event</span>

          <h3 className="text-[14px] tracking-widest text-zinc-100 italic">Akad Nikah</h3>

          <p className="text-[11px] text-white mt-1">Jumat, 16 Januari 2026</p>

          <p className="text-[9px] text-zinc-500 italic mt-1 leading-relaxed mb-4">

            Muntilan, Sukomangli, Kec. Reban

          </p>

          <a

            href="https://maps.app.goo.gl/CWM599Gyaa4uV7XU6"

            target="_blank"

            className="text-[9px] bg-[#E50914] text-white px-5 py-2 rounded-sm font-bold tracking-widest hover:bg-red-700 transition-all shadow-lg"

          >

            LIHAT LOKASI

          </a>

        </div>



        {/* WALIMATUL URS (SIDE-BY-SIDE) */}

        <div className="grid grid-cols-2 gap-4 w-full">

          {/* Laki-laki */}

          <div className="flex flex-col items-center text-center border-r border-zinc-900/50 pr-2">

            <span className="text-zinc-600 text-[7px] tracking-[0.2em] uppercase font-bold mb-1">Bride's Party</span>

            <h3 className="text-[12px] tracking-tight text-zinc-200 italic leading-tight">Walimatul 'Urs</h3>

            <p className="text-[10px] text-zinc-400 mt-1">17 — 18 Jan '26</p>

            <p className="text-[8px] text-zinc-500 italic mt-1 mb-4 leading-tight">

               Muntilan, Sukomangli Kec. Reban

            </p>

            <a

              href="https://maps.app.goo.gl/CWM599Gyaa4uV7XU6"

              target="_blank"

              className="text-[8px] bg-[#E50914] text-white px-3 py-1.5 rounded-sm font-bold tracking-wider"

            >

              MAPS

            </a>

          </div>



          {/* Wanita */}

          <div className="flex flex-col items-center text-center pl-2">

            <span className="text-zinc-600 text-[7px] tracking-[0.2em] uppercase font-bold mb-1">Groom's Party</span>

            <h3 className="text-[12px] tracking-tight text-zinc-200 italic leading-tight">Walimatul 'Urs</h3>

            <p className="text-[10px] text-zinc-400 mt-1">14 — 15 Jan '26</p>

            <p className="text-[8px] text-zinc-500 italic mt-1 mb-4 leading-tight">

             Lobang Timur, Sangubanyu, Kec. Bawang

            </p>

            <a

              href="https://maps.app.goo.gl/MFSeaSbARsjF8Wpr8"

              target="_blank"

              className="text-[8px] bg-[#E50914] text-white px-3 py-1.5 rounded-sm font-bold tracking-wider"

            >

              MAPS

            </a>

          </div>

        </div>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `

        @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;1,300&display=swap');

        .font-roboto { font-family: 'Roboto', sans-serif; }

      ` }} />

    </section>

  );

}