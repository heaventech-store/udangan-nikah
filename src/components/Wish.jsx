import { useEffect, useState, useRef } from "react";
import { supabase } from "../lib/supabase";

export default function Wish() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const listRef = useRef(null);

  // Ambil nama dari URL & bersihkan tanda '+'
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to")?.replace(/\+/g, " ") || "Tamu Undangan";
    setName(guest);
  }, []);

  useEffect(() => {
    fetchWishes();
  }, []);

  const fetchWishes = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("wishes")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (!error && data) setWishes(data);
    else if (error) setError(true);
  };

  const submitWish = async (e) => {
    e.preventDefault();
    if (!message || !supabase) return;

    setLoading(true);
    const { error } = await supabase
      .from("wishes")
      .insert([{ name, message }]);

    setLoading(false);

    if (!error) {
      setMessage("");
      fetchWishes();
      setTimeout(() => {
        listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }, 300);
    } else {
      setError(true);
    }
  };

  // Fungsi untuk mengambil inisial (Contoh: Zain Linda -> ZL)
  const getInitial = (fullname) => {
    return fullname
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <section className="py-16 px-6 bg-black border-t border-zinc-900">
      <div className="max-w-md mx-auto">
        <h2 className="text-center text-3xl text-red-600 mb-2 font-normal" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          Wish for the Couple
        </h2>
        <p className="text-center text-zinc-500 text-[10px] mb-10 uppercase tracking-[0.3em] font-light">
          Kirimkan Doa & Restu Terbaik Anda
        </p>

        {/* LIST UCAPAN ALA NETFLIX PROFILES */}
        <div
          ref={listRef}
          className="max-h-[450px] overflow-y-auto space-y-5 mb-12 pr-2 scrollbar-thin"
        >
          {wishes.map((w, i) => (
            <div
              key={w.id}
              className="flex gap-4 items-start group animate-fadeInUp"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Avatar Inisial ala Profil Netflix */}
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center border border-white/10 shadow-lg shadow-red-950/20">
                <span className="text-white text-xs font-bold tracking-tighter">
                  {getInitial(w.name)}
                </span>
              </div>

              {/* Bubble Chat / Card */}
              <div className="flex-1 bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-2xl rounded-tl-none p-4 group-hover:bg-zinc-900/60 transition-colors">
                <div className="flex justify-between items-center mb-1.5">
                   <p className="text-[11px] text-red-500 font-bold uppercase tracking-wider">
                    {w.name}
                  </p>
                </div>
                <p className="text-[13px] text-zinc-300 leading-relaxed font-light italic opacity-90">
                  "{w.message}"
                </p>
              </div>
            </div>
          ))}

          {wishes.length === 0 && !error && (
            <p className="text-center text-xs text-zinc-700 italic py-10">Menunggu doa pertama... 💌</p>
          )}
        </div>

        {/* FORM */}
        <form onSubmit={submitWish} className="space-y-4 bg-zinc-900/20 p-6 rounded-3xl border border-white/5 shadow-2xl">
          <div className="relative group">
            <input
              value={name}
              disabled
              className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/80 text-white border border-zinc-800 text-[13px] opacity-50 cursor-not-allowed italic font-light"
            />
            <span className="absolute right-4 top-3.5 text-[9px] text-zinc-600 uppercase font-bold tracking-widest">Guest</span>
          </div>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis ucapan anda di sini..."
            required
            className="w-full px-4 py-4 rounded-xl bg-zinc-900/50 text-white border border-zinc-800 text-[13px] focus:border-red-600 focus:ring-1 focus:ring-red-600/50 outline-none transition-all placeholder:text-zinc-700"
            rows={4}
          />

          <button
            disabled={loading}
            className="w-full py-4 rounded-xl bg-[#E50914] text-white font-black text-[11px] uppercase tracking-[0.3em] 
              hover:bg-red-700 active:scale-[0.97] transition-all disabled:opacity-50 shadow-[0_10px_20px_-10px_rgba(229,9,20,0.5)]"
          >
            {loading ? "SISTEM MENGIRIM..." : "KIRIM UCAPAN"}
          </button>
        </form>

        {error && (
          <p className="text-center text-[10px] text-zinc-700 mt-8 tracking-tighter">
            DATABASE SEDANG MAINTENANCE • SILAKAN COBA LAGI NANTI
          </p>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-thin::-webkit-scrollbar { width: 3px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: #E50914; }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
      ` }} />
    </section>
  );
}