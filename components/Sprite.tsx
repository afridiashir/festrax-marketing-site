import type { CSSProperties } from "react";

export default function Sprite() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" } as CSSProperties} aria-hidden="true">
        <defs>
          <symbol id="i-calendar" viewBox="0 0 24 24">
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </symbol>
          <symbol id="i-wallet" viewBox="0 0 24 24">
            <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
            <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
          </symbol>
          <symbol id="i-utensils" viewBox="0 0 24 24">
            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
            <path d="M7 2v20" />
            <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
          </symbol>
          <symbol id="i-users" viewBox="0 0 24 24">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </symbol>
          <symbol id="i-file" viewBox="0 0 24 24">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
          </symbol>
          <symbol id="i-chart" viewBox="0 0 24 24">
            <path d="M3 3v18h18" />
            <path d="M18 17V9M13 17V5M8 17v-3" />
          </symbol>
          <symbol id="i-message" viewBox="0 0 24 24">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </symbol>
          <symbol id="i-shield" viewBox="0 0 24 24">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
          </symbol>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="M20 6 9 17l-5-5" />
          </symbol>
          <symbol id="i-menu" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </symbol>
          <symbol id="i-x" viewBox="0 0 24 24">
            <path d="M18 6 6 18M6 6l12 12" />
          </symbol>
          <symbol id="i-sun" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </symbol>
          <symbol id="i-moon" viewBox="0 0 24 24">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </symbol>
          <symbol id="i-chevron" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </symbol>
          <symbol id="i-globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
          </symbol>
          <symbol id="i-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </symbol>
          <symbol id="i-download" viewBox="0 0 24 24">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5M12 15V3" />
          </symbol>
          <symbol id="i-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </symbol>
          <symbol id="i-history" viewBox="0 0 24 24">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5M12 7v5l4 2" />
          </symbol>
          <symbol id="i-lock" viewBox="0 0 24 24">
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </symbol>
          <symbol id="i-building" viewBox="0 0 24 24">
            <rect width="16" height="20" x="4" y="2" rx="2" />
            <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
          </symbol>
          <symbol id="i-bell" viewBox="0 0 24 24">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </symbol>
          <symbol id="i-phone" viewBox="0 0 24 24">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </symbol>
          <symbol id="i-mail" viewBox="0 0 24 24">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </symbol>
          <symbol id="i-pin" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </symbol>
          <symbol id="i-spark" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M12 2c.6 6 4 9.4 10 10-6 .6-9.4 4-10 10-.6-6-4-9.4-10-10 6-.6 9.4-4 10-10Z"
            />
          </symbol>

          <g id="fl-leaf">
            <path d="M0 0 C10 -11 28 -12 42 0 C28 12 10 11 0 0Z" fill="currentColor" />
            <path d="M3 0 H36" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="1.2" />
          </g>
          <g id="fl-rose">
            <circle r="26" fill="currentColor" />
            <circle cx="-4" cy="-3" r="20" fill="#FFFFFF" fillOpacity=".22" />
            <path
              d="M-20 4 C-16 20 16 20 20 4"
              stroke="#7A1F3D"
              strokeOpacity=".18"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M-22 -4 C-18 -18 4 -24 18 -14"
              stroke="#7A1F3D"
              strokeOpacity=".14"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M-9 -1 C-9 -12 11 -12 11 -1 C11 8 -3 9 -5 2 C-6 -4 4 -6 4 -1"
              stroke="#7A1F3D"
              strokeOpacity=".3"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          <g id="fl-bloom">
            <g fill="currentColor">
              <ellipse cy="-13" rx="8" ry="13" />
              <ellipse cy="-13" rx="8" ry="13" transform="rotate(60)" />
              <ellipse cy="-13" rx="8" ry="13" transform="rotate(120)" />
              <ellipse cy="-13" rx="8" ry="13" transform="rotate(180)" />
              <ellipse cy="-13" rx="8" ry="13" transform="rotate(240)" />
              <ellipse cy="-13" rx="8" ry="13" transform="rotate(300)" />
            </g>
            <circle r="6.5" fill="#9A5B00" fillOpacity=".75" />
            <circle cx="-2" cy="-2" r="2" fill="#FFFFFF" fillOpacity=".6" />
          </g>
          <g id="ornament">
            <path
              d="M4 10 H58 M102 10 H156"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity=".55"
            />
            <circle cx="64" cy="10" r="2" fill="currentColor" />
            <circle cx="96" cy="10" r="2" fill="currentColor" />
            <path d="M80 1 Q81 9 89 10 Q81 11 80 19 Q79 11 71 10 Q79 9 80 1 Z" fill="currentColor" />
          </g>
          <g id="mandala" fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle r="200" strokeDasharray="2 7" strokeLinecap="round" />
            <circle r="186" />
            <circle r="120" strokeDasharray="1 6" strokeLinecap="round" />
            <circle r="72" />
            <path transform="rotate(0)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(11.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(22.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(33.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(45)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(56.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(67.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(78.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(90)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(101.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(112.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(123.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(135)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(146.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(157.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(168.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(180)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(191.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(202.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(213.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(225)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(236.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(247.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(258.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(270)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(281.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(292.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(303.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(315)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(326.25)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(337.5)" d="M0 -184 C 22 -160 22 -134 0 -122 C -22 -134 -22 -160 0 -184Z" />
            <circle transform="rotate(348.75)" cy="-170" r="2.6" fill="currentColor" stroke="none" />
            <path transform="rotate(15)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(45)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(75)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(105)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(135)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(165)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(195)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(225)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(255)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(285)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(315)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(345)" d="M0 -118 C 14 -102 14 -86 0 -76 C -14 -86 -14 -102 0 -118Z" />
            <path transform="rotate(0)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(45)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(90)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(135)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(180)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(225)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(270)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
            <path transform="rotate(315)" d="M0 -70 Q 10 -40 0 -26 Q -10 -40 0 -70Z" />
          </g>
          <g id="floral-sprig">
            <g fill="none" stroke="#6E8B6B" strokeWidth="2" strokeLinecap="round">
              <path d="M0 160 C30 130 60 112 112 96" />
              <path d="M40 130 C50 104 58 82 56 52" />
              <path d="M72 116 C96 122 120 132 148 128" />
            </g>
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(20 144) rotate(-80) scale(.9)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(30 138) rotate(10) scale(1)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(50 92) rotate(-150) scale(.9)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(54 76) rotate(-40) scale(.8)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(84 106) rotate(-30) scale(.9)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(96 120) rotate(30) scale(.9)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(124 130) rotate(-10) scale(.7)" />
            <use href="#fl-rose" color="#F2C9D3" transform="translate(64 108) scale(.85)" />
            <use href="#fl-rose" color="#F7EBD3" transform="translate(56 50) scale(.5)" />
            <use href="#fl-bloom" color="#E8BE4F" transform="translate(114 94) scale(.55)" />
            <use href="#fl-bloom" color="#F2C9D3" transform="translate(148 128) scale(.42)" />
            <g fill="#C9A227">
              <circle cx="30" cy="112" r="2.6" />
              <circle cx="24" cy="104" r="2.2" />
              <circle cx="100" cy="80" r="2.4" />
            </g>
          </g>
          <g id="floral-cluster">
            <g fill="none" stroke="#6E8B6B" strokeWidth="2.5" strokeLinecap="round">
              <path d="M70 640 C60 540 110 470 95 380 C82 300 120 230 110 150 C104 100 130 50 160 10" />
              <path d="M95 380 C130 360 170 370 200 350" />
              <path d="M110 150 C140 140 170 150 192 130" />
              <path d="M100 470 C130 470 160 490 190 480" />
              <path d="M105 260 C80 250 50 255 30 240" />
            </g>
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(72 600) rotate(-120) scale(1.4)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(80 560) rotate(-40) scale(1.5)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(95 520) rotate(-150) scale(1.3)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(105 480) rotate(-30) scale(1.4)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(100 430) rotate(-160) scale(1.5)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(92 350) rotate(-20) scale(1.3)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(95 330) rotate(-150) scale(1.4)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(110 235) rotate(-30) scale(1.3)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(108 195) rotate(-160) scale(1.2)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(115 115) rotate(-40) scale(1.1)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(118 92) rotate(-140) scale(1.1)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(138 50) rotate(-60) scale(1)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(150 30) rotate(-125) scale(.9)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(165 366) rotate(-20) scale(1)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(185 356) rotate(15) scale(.9)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(160 146) rotate(-25) scale(.9)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(155 482) rotate(15) scale(1)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(48 250) rotate(-170) scale(1)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(66 254) rotate(150) scale(.9)" />

            <use href="#fl-leaf" color="#A9C1A2" transform="translate(70 420) rotate(-200) scale(1.6)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(110 420) rotate(10) scale(1.5)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(76 300) rotate(-190) scale(1.6)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(118 290) rotate(20) scale(1.5)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(120 300) rotate(-60) scale(1.3)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(100 215) rotate(-200) scale(1.2)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(130 215) rotate(30) scale(1.1)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(64 530) rotate(-210) scale(1.3)" />
            <use href="#fl-leaf" color="#A9C1A2" transform="translate(88 530) rotate(20) scale(1.2)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(196 350) rotate(60) scale(.8)" />
            <use href="#fl-leaf" color="#5E7D5A" transform="translate(188 480) rotate(70) scale(.8)" />
            <use href="#fl-leaf" color="#7F9C7A" transform="translate(66 620) rotate(-60) scale(1.3)" />

            <use href="#fl-rose" color="#F7EBD3" transform="translate(88 420) scale(1.35)" />
            <use href="#fl-rose" color="#F0CF7A" transform="translate(126 372) scale(.85)" />
            <use href="#fl-rose" color="#F7EBD3" transform="translate(130 160) scale(.7)" />
            <use href="#fl-bloom" color="#F2C9D3" transform="translate(60 340) scale(.55)" />
            <use href="#fl-bloom" color="#E8BE4F" transform="translate(104 580) scale(.6)" />
            <use href="#fl-rose" color="#F2C9D3" transform="translate(96 296) scale(1.5)" />
            <use href="#fl-rose" color="#E8AEBD" transform="translate(118 212) scale(1)" />
            <use href="#fl-rose" color="#F2C9D3" transform="translate(76 524) scale(.9)" />
            <use href="#fl-bloom" color="#E8BE4F" transform="translate(202 350) scale(.85)" />
            <use href="#fl-bloom" color="#F0CF7A" transform="translate(194 128) scale(.65)" />
            <use href="#fl-bloom" color="#E8BE4F" transform="translate(192 480) scale(.7)" />
            <use href="#fl-bloom" color="#F2C9D3" transform="translate(28 238) scale(.6)" />

            <g fill="#C9A227">
              <circle cx="150" cy="72" r="3" />
              <circle cx="160" cy="62" r="3.4" />
              <circle cx="168" cy="74" r="2.6" />
              <circle cx="58" cy="470" r="3" />
              <circle cx="48" cy="460" r="2.6" />
              <circle cx="132" cy="566" r="3" />
              <circle cx="140" cy="556" r="2.4" />
              <circle cx="214" cy="372" r="2.4" />
            </g>
          </g>
        </defs>
      </svg>
    </>
  );
}
