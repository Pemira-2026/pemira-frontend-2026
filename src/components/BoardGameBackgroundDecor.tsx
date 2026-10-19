import React from 'react';

export const BoardGameBackgroundDecor: React.FC = () => {
  return (
    <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
      
      {/* ========================================================================= */}
      {/* LEFT SIDE: MONOPOLY TRACK & FLOATING DICE (Based on Poster 1)            */}
      {/* ========================================================================= */}
      <div className="hidden xl:block fixed top-24 -left-12 2xl:left-0 z-0 transition-all duration-300">
        <div className="relative">
          
          {/* Floating Tumbling 3D Dice at Top Left */}
          <div className="absolute -top-12 left-16 z-20 flex gap-3 animate-[bounce_4s_infinite_ease-in-out]">
            {/* Die 1 (Showing 5) */}
            <div className="w-12 h-12 bg-white rounded-xl border-3 border-[#212e5d] shadow-[4px_6px_0px_0px_#212e5d] rotate-[-18deg] flex flex-col justify-between p-2">
              <div className="flex justify-between">
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
              </div>
              <div className="flex justify-center">
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
              </div>
              <div className="flex justify-between">
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
              </div>
            </div>

            {/* Die 2 (Showing 6) */}
            <div className="w-11 h-11 bg-white rounded-xl border-3 border-[#212e5d] shadow-[3px_5px_0px_0px_#212e5d] rotate-[14deg] flex justify-between p-2">
              <div className="flex flex-col justify-between">
                <span className="w-1.5 h-1.5 rounded-full bg-[#212e5d]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#212e5d]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#212e5d]"></span>
              </div>
              <div className="flex flex-col justify-between">
                <span className="w-1.5 h-1.5 rounded-full bg-[#212e5d]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#212e5d]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#212e5d]"></span>
              </div>
            </div>
          </div>

          {/* Angled Board Game Track Strip (Monopoly Board Edge) */}
          <div className="w-64 bg-[#f8f9fa] border-4 border-[#212e5d] rounded-2xl shadow-[8px_10px_0px_0px_#212e5d] rotate-[-7deg] overflow-hidden opacity-90 hover:opacity-100 transition-opacity">
            
            {/* Track Header Bar */}
            <div className="bg-[#212e5d] text-white py-1 px-4 text-center border-b-3 border-[#212e5d]">
              <span className="font-bebas text-sm tracking-widest uppercase">JALUR PEMILIHAN 2026</span>
            </div>

            {/* Tile: CORNER "GO!" */}
            <div className="p-4 border-b-3 border-[#212e5d] bg-[#fdfdfd] relative">
              <div className="absolute top-2 right-2 text-[10px] font-mono text-[#57607e] font-bold">START</div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#212e5d] rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#dca92b]">
                  <span className="font-anton text-2xl text-white tracking-wider">GO!</span>
                </div>
                <div>
                  <div className="font-anton text-lg text-[#212e5d] leading-none">AMBIL SUARA</div>
                  <div className="text-[10px] text-[#57607e] font-semibold mt-1">Lewati bilik dan gunakan hak pilih Anda</div>
                </div>
              </div>
            </div>

            {/* Tile 1: "1 - SOMETHING BIG IS COMING" */}
            <div className="p-3.5 border-b-3 border-[#212e5d] bg-white relative">
              <span className="font-anton text-xl text-[#212e5d] absolute top-1.5 left-2.5">1</span>
              <div className="ml-6">
                <div className="font-serif italic text-xs font-black text-[#212e5d] tracking-wide">
                  SOMETHING BIG IS COMING
                </div>
                <div className="text-[9px] text-[#57607e] font-mono font-bold mt-0.5">2026 • REGENERASI KAMPUS</div>
              </div>
            </div>

            {/* Tile 2: "2 - SAVE THE DATE" */}
            <div className="p-3.5 border-b-3 border-[#212e5d] bg-[#fbfbfb] relative">
              <span className="font-anton text-xl text-[#212e5d] absolute top-1.5 left-2.5">2</span>
              <div className="ml-6">
                <div className="text-[10px] font-bebas tracking-wider text-[#9f5550] uppercase font-bold">
                  SAVE THE DATE
                </div>
                <div className="text-[9px] text-[#57607e] leading-snug mt-0.5 font-medium">
                  Satu suara membawa perubahan besar bagi masa depan seluruh mahasiswa.
                </div>
              </div>
            </div>

            {/* Tile 3: Halftone Mystery Question Mark (Poster 1) */}
            <div className="p-3 bg-white flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bebas text-[#00828a] tracking-wider uppercase font-bold">CHANCE CARD</div>
                <div className="text-[9px] text-[#57607e] font-semibold">Tentukan Pilihanmu</div>
              </div>
              <div className="w-9 h-9 rounded-lg bg-[#efefef] border-2 border-[#212e5d] flex items-center justify-center shadow-[2px_2px_0px_0px_#212e5d]">
                <span className="font-anton text-2xl text-[#212e5d]">?</span>
              </div>
            </div>

          </div>

          {/* Fanned START Cards at Bottom of Left Track */}
          <div className="relative h-28 mt-4 ml-6">
            <div className="absolute top-1 left-0 w-24 h-32 bg-[#212e5d] rounded-xl border-3 border-white shadow-lg rotate-[-16deg] flex items-center justify-center">
              <div className="w-14 h-7 rounded-full border-2 border-white/70 flex items-center justify-center">
                <span className="text-white font-bebas text-xs tracking-widest">START</span>
              </div>
            </div>
            <div className="absolute top-0 left-8 w-24 h-32 bg-[#232f64] rounded-xl border-3 border-white shadow-xl rotate-[4deg] flex items-center justify-center">
              <div className="w-14 h-7 rounded-full border-2 border-white/90 flex items-center justify-center">
                <span className="text-white font-bebas text-xs tracking-widest">START</span>
              </div>
            </div>
          </div>

        </div>
      </div>


      {/* ========================================================================= */}
      {/* RIGHT SIDE: REVEAL KABINET & CARDS (Based on Poster 1)                    */}
      {/* ========================================================================= */}
      <div className="hidden xl:block fixed top-24 -right-12 2xl:right-0 z-0 transition-all duration-300">
        <div className="relative">
          
          {/* Floating Die at Top Right */}
          <div className="absolute -top-10 right-16 z-20 animate-[bounce_4.5s_infinite_ease-in-out]">
            <div className="w-12 h-12 bg-white rounded-xl border-3 border-[#212e5d] shadow-[-4px_6px_0px_0px_#212e5d] rotate-[22deg] flex flex-col justify-between p-2">
              <div className="flex justify-between">
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
              </div>
              <div className="flex justify-between">
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
                <span className="w-2 h-2 rounded-full bg-[#212e5d]"></span>
              </div>
            </div>
          </div>

          {/* Angled Board Game Track Strip */}
          <div className="w-64 bg-[#f8f9fa] border-4 border-[#212e5d] rounded-2xl shadow-[-8px_10px_0px_0px_#212e5d] rotate-[7deg] overflow-hidden opacity-90 hover:opacity-100 transition-opacity">
            
            {/* Track Header Bar */}
            <div className="bg-[#212e5d] text-white py-1 px-4 text-center border-b-3 border-[#212e5d]">
              <span className="font-bebas text-sm tracking-widest uppercase">PAPAN KEPUTUSAN</span>
            </div>

            {/* Tile: REVEAL KABINET with Crowd Silhouette (Poster 1) */}
            <div className="p-3.5 border-b-3 border-[#212e5d] bg-white relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-anton text-sm text-[#212e5d] tracking-wide uppercase leading-tight">
                    REVEAL <br />KABINET
                  </div>
                  <div className="text-[9px] text-[#57607e] font-semibold mt-1">Pemimpin Baru Kampus</div>
                </div>
                {/* Silhouette SVG of crowd */}
                <div className="w-16 h-12 bg-[#efefef] rounded-lg border-2 border-[#212e5d] flex items-end justify-center overflow-hidden p-1">
                  <svg className="w-full h-10 text-[#212e5d]/80" viewBox="0 0 100 60" fill="currentColor">
                    <circle cx="20" cy="18" r="8" />
                    <circle cx="50" cy="12" r="9" />
                    <circle cx="80" cy="16" r="8" />
                    <path d="M5 55 C5 35, 35 35, 35 55 Z" />
                    <path d="M30 55 C30 28, 70 28, 70 55 Z" />
                    <path d="M65 55 C65 32, 95 32, 95 55 Z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Tile: KOTAK SUARA ZERO-LINKABILITY */}
            <div className="p-3.5 border-b-3 border-[#212e5d] bg-[#fbfbfb] relative">
              <div className="text-[10px] font-bebas tracking-wider text-[#00828a] uppercase font-bold">
                KOTAK SUARA DIGITAL
              </div>
              <div className="text-[9px] text-[#57607e] leading-snug mt-0.5 font-medium">
                Setiap kertas suara tersimpan anonim tanpa jejak nama atau identitas pemilih.
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[9px] text-[#212e5d] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00828a]"></span>
                <span>Zero-Linkability Active</span>
              </div>
            </div>

            {/* Tile: TANDA TERIMA KRIPTOGRAFIS */}
            <div className="p-3 bg-white flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bebas text-[#dca92b] tracking-wider uppercase font-bold">HMAC RECEIPT</div>
                <div className="text-[9px] text-[#57607e] font-semibold">Bukti Coblos Anti-Korupsi</div>
              </div>
              <div className="w-8 h-8 rounded-lg bg-[#212e5d] text-white flex items-center justify-center font-mono font-bold text-xs shadow-[2px_2px_0px_0px_#9f5550]">
                #1
              </div>
            </div>

          </div>

          {/* Stacked Community Cards at Bottom Right */}
          <div className="relative h-28 mt-4 mr-6 flex justify-end">
            <div className="absolute top-1 right-8 w-24 h-32 bg-[#9f5550] rounded-xl border-3 border-white shadow-lg rotate-[14deg] flex items-center justify-center">
              <span className="text-white font-bebas text-xs tracking-widest text-center px-1">SUARA SAH</span>
            </div>
            <div className="absolute top-0 right-0 w-24 h-32 bg-[#212e5d] rounded-xl border-3 border-white shadow-xl rotate-[-6deg] flex items-center justify-center">
              <div className="w-14 h-7 rounded-full border-2 border-white/90 flex items-center justify-center">
                <span className="text-white font-bebas text-xs tracking-widest">START</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
