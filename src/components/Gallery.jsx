// src/components/Gallery.jsx
import React from "react";

// IMPORT ASSETS
import story1 from "../assets/images/story-1.jpg"
import story2 from "../assets/images/story-2.jpg"
import story3 from "../assets/images/story-3.jpg"
import story4 from "../assets/images/story-4.jpg"

import grid1 from "../assets/images/grid-1.jpg"
import grid2 from "../assets/images/grid-2.jpeg"
import grid3 from "../assets/images/grid-3.jpg"
import grid4 from "../assets/images/grid-4.jpg"
import grid5 from "../assets/images/grid-5.jpg"
import grid6 from "../assets/images/grid-6.jpg"
import grid7 from "../assets/images/grid-7.jpeg"
import grid8 from "../assets/images/grid-8.jpeg"
import grid9 from "../assets/images/grid-9.jpg"

const storyData = [
  {
    image: story1,
    episodeTag: "EPISODE 1",
    title: "Previously In the same Story",
    duration: "2015 • 42m",
    caption: "Mereka pernah berada di ruang yang sama, menjalani hari tanpa saling menyapa. Tanpa ada dialog dan kebersamaan yang bermakna, hanya diam yang belum tahu akan kembali muncul…"
  },
  {
    image: story2,
    episodeTag: "EPISODE 2",
    title: "The Distance Still Remains",
    duration: "2021 • 38m",
    caption: "Waktu memisahkan tanpa sempat berpamitan. Beberapa pertemuan kembali terjadi, namun selalu berakhir sebagai persimpangan. Seolah cerita ini sengaja ditunda…"
  },
  {
    image: story3,
    episodeTag: "EPISODE 3",
    title: "Seen, But Unspoken",
    duration: "2023 • 45m",
    caption: "Bertahun kemudian, sebuah nama muncul kembali. Tanpa suara, tanpa janji. Hanya isyarat halus, penantian panjang dan perasaan yang memilih bertahan…"
  },
  {
    image: story4,
    episodeTag: "SEASON FINALE",
    title: "When the Story Decides",
    duration: "2026 • 60m",
    caption: "Hingga akhirnya, takdir berhenti bersembunyi. Diam berubah menjadi keberanian, dan dua garis yang lama sejajar memilih bersatu … "
  }
]

const galleryPhotos = [
  grid1, grid2, grid3,
  grid4, grid5, grid6,
  grid7, grid8, grid9
]

export default function Gallery() {
  return (
    <section className="bg-black text-white py-12 pt-0 -mt-1" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
      
      {/* SECTION 1: OUR STORY */}
      <div className="px-6 mb-16">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-1 h-6 bg-red-600 shadow-[0_0_10px_#E50914]"></div>
          <h2 className="text-2xl font-bold tracking-[0.2em] uppercase">Our Story</h2>
        </div>

        <div className="space-y-12">
          {storyData.map((item, index) => (
            <div key={index} className="flex flex-col group">
              
              <div className="flex items-center gap-5 mb-4">
                <div className="relative w-40 aspect-video flex-shrink-0 overflow-hidden rounded-md bg-zinc-900 border border-zinc-800 shadow-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] bg-red-600 w-[90%] shadow-[0_0_8px_#E50914]"></div>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[10px] text-red-600 tracking-[0.3em] font-bold uppercase mb-1">
                    {item.episodeTag}
                  </span>
                  <h3 className="text-[15px] font-normal text-zinc-100 leading-tight font-sans italic opacity-90">
                    {item.title}
                  </h3>
                  <span className="text-[9px] text-zinc-500 font-sans tracking-[0.2em] mt-1 uppercase">
                    {item.duration}
                  </span>
                </div>
              </div>
              
              <div className="pl-4 border-l-2 border-zinc-900 group-hover:border-red-600/40 transition-colors duration-700">
                <p className="font-sans text-[11px] text-zinc-400 leading-relaxed italic pr-4">
                  {item.caption}
                </p>
                
                {/* Gabung di sini: Kalimat Penutup langsung di bawah sinopsis Season Finale */}
                {index === 3 && (
                  <p className="mt-4 text-white text-[10px] tracking-[0.5em] uppercase font-light animate-pulse">
                    AWAL KISAH SELAMANYA
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: OUR GALLERY */}
      <div className="px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-red-600 shadow-[0_0_10px_#E50914]"></div>
          <h2 className="text-2xl font-bold tracking-[0.2em] uppercase">Our Gallery</h2>
        </div>
        
        <div className="grid grid-cols-3 rounded-2xl gap-2">
          {galleryPhotos.map((img, i) => (
            <div key={i} className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-zinc-900 group border border-zinc-800/30">
              <img
                src={img}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;1,300&display=swap');
        .font-sans { font-family: 'Roboto', sans-serif; }
      ` }} />
    </section>
  )
}