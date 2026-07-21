import React from "react";

export default function Logo({ className = "h-8 sm:h-9", light = false }: { className?: string; light?: boolean }) {
  const primaryColor = light ? "#FFFFFF" : "#001336"; // Navy Blue / White
  
  return (
    <div className={`flex items-center gap-2 cursor-pointer select-none group shrink-0`} id="rs-webify-logo">
      <svg
        className={`${className} transition-transform duration-300 group-hover:scale-105 shrink-0 aspect-square`}
        viewBox="0 0 3333.33 3333.33"
        style={{
          shapeRendering: "geometricPrecision",
          textRendering: "geometricPrecision",
          imageRendering: "optimizeQuality",
          fillRule: "evenodd",
          clipRule: "evenodd"
        }}
      >
        <defs>
          <linearGradient id="id0" gradientUnits="userSpaceOnUse" x1="316.41" y1="1737.22" x2="446.78" y2="1737.22">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="id1" gradientUnits="userSpaceOnUse" x1="515.34" y1="886" x2="701.24" y2="886">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="0.619608" stopColor="#4C35F7" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="id2" gradientUnits="userSpaceOnUse" x1="355.5" y1="2111.39" x2="609.42" y2="2111.39">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="0.839216" stopColor="#4C35F7" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="id3" gradientUnits="userSpaceOnUse" xlinkHref="#id0" x1="536.24" y1="2461.77" x2="1832.8" y2="2461.77">
          </linearGradient>
          <linearGradient id="id4" gradientUnits="userSpaceOnUse" x1="419.55" y1="1079.11" x2="552.2" y2="1079.11">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="0.988235" stopColor="#4C35F7" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="id5" gradientUnits="userSpaceOnUse" x1="2020.04" y1="1822.69" x2="3068.52" y2="1842.93">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="0.239216" stopColor="#4C35F7" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="id6" gradientUnits="userSpaceOnUse" x1="690.47" y1="718.7" x2="1583.96" y2="718.7">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="0.180392" stopColor="#4C35F7" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="id7" gradientUnits="userSpaceOnUse" x1="292.57" y1="1355.28" x2="550.44" y2="1355.28">
            <stop offset="0" stopColor="#024AF3" stopOpacity={1} />
            <stop offset="0.380392" stopColor="#4C35F7" stopOpacity={1} />
            <stop offset="1" stopColor="#971FFB" stopOpacity={1} />
          </linearGradient>
        </defs>
        <g id="Layer_x0020_1">
          <g id="_2711564565840">
            <path fill="url(#id5)" d="M2384.78 1168.61c185.17,10.24 281.53,-91.49 380.13,-257.77l-111.3 -48.76 320.33 -195.99 49.36 371.77 -99.32 -51.04c-100.96,310.89 -306.24,437.98 -553.77,430.27 -216.11,10.69 -181.83,277.11 2.41,273.84 247.65,-0.93 498.79,-6.61 564.62,387.33 4.48,330.37 -229.11,458.34 -494.11,433.98l-197.31 -272.51 291.02 -3.31c174.58,-20.82 185.57,-294.77 -36.16,-295.8 -755.85,75.68 -608.65,-823.18 -115.91,-772.02z" />
            <path fill="url(#id6)" d="M1590.99 539.07c-293.43,-73.95 -590.71,-19.59 -893.5,217.45l40.33 42.09c247.04,-218.97 532.82,-308.47 853.17,-259.54z" />
            <circle fill="url(#id1)" cx="608.29" cy="886.01" r="92.95" />
            <path fill="url(#id4)" d="M482.71 1167.54c-18.86,-13.14 -40.05,-19.89 -63.17,-21.32 20.74,-55.94 48.05,-108.12 83.7,-155.55 13.44,17.33 30.19,28.06 48.95,34.74 -29.6,45.23 -52.66,92.63 -69.48,142.13z" />
            <circle fill="url(#id7)" cx="401.32" cy="1335.1" r="128.94" />
            <path fill="url(#id0)" d="M366.71 1966.09c-45.6,-140.39 -61.16,-292.45 -42.7,-457.75 27.41,13.51 53.61,18.56 78.74,16.02 -17.85,138.43 0.85,270.77 44.04,399.03 -34.47,7.23 -60.27,22.27 -80.07,42.7z" />
            <circle fill="url(#id2)" cx="482.46" cy="2111.39" r="126.96" />
            <path fill="url(#id3)" d="M1832.8 2512.87c-451.94,251.5 -876.55,108.35 -1215.03,-284.37 -23.28,34.83 -51.23,50.93 -81.53,57.67 352.31,466.78 935.53,521.77 1296.56,226.7z" />
            <path fill={primaryColor} d="M1631.44 1153.93c49.28,8.78 87.35,32.26 112.54,63.22 19.57,24.07 31.36,52.66 34.57,82.39 3.21,29.73 -2.16,60.61 -16.87,89.25 -19.32,37.59 -54.74,71.34 -108.03,93.56l-0.81 0.16 -809.93 2.17 0 740.25 289.21 166.98 0 -628.55c76.69,-0.09 153.41,-0.18 230.1,0l610.89 746.08 380.07 0 -612.08 -744.49 171.03 -105.64c-18.71,-86.13 -16.31,-166.6 7.71,-241.28 24.03,-74.72 69.7,-143.6 137.46,-206.49 -37.91,-119.96 -92.57,-199.05 -158.8,-249.93 -66.38,-51 -144.48,-73.75 -228.99,-81 -0.06,-0 -0.11,-0.01 -0.17,-0.01l-824.26 1.03 0 265.74 786.34 6.54z" />
          </g>
        </g>
      </svg>

      <div className="flex flex-col shrink-0">
        <span className={`text-base sm:text-lg lg:text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
          RS <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-500 bg-clip-text text-transparent">Webify</span>
        </span>
        <span className={`text-[8px] sm:text-[9px] font-bold tracking-widest uppercase ${light ? "text-slate-400" : "text-slate-500"}`}>
          Pvt. Ltd.
        </span>
      </div>
    </div>
  );
}
