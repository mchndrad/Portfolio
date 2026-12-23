// BERKAS INI: logo alat dan logo kontak

import LOGO from '../aset/logo.json' // gambar semua logo
const KUNCI = {                      // pasangan nama yang tampil dengan nama logonya. Tambah baris di sini kalau ada alat baru
  Python: 'python',                  // logo Python
  pandas: 'pandas',                  // logo pandas
  NumPy: 'numpy',                    // logo NumPy
  'scikit-learn': 'scikitlearn',     // logo scikit-learn
  Jupyter: 'jupyter',                // logo Jupyter
  'Google Colab': 'googlecolab',     // logo Google Colab
  Streamlit: 'streamlit',            // logo Streamlit
  Plotly: 'plotly',                  // logo Plotly
  React: 'react',                    // logo React
  'Next.js': 'nextdotjs',            // logo Next.js
  Vite: 'vite',                      // logo Vite
  'Tailwind CSS': 'tailwindcss',     // logo Tailwind CSS
  'Framer Motion': 'framer',         // logo Framer Motion
  TypeScript: 'typescript',          // logo TypeScript
  JavaScript: 'javascript',          // logo JavaScript
  Django: 'django',                  // logo Django
  Flutter: 'flutter',                // logo Flutter
  Dart: 'dart',                      // logo Dart
  Firebase: 'firebase',              // logo Firebase
  Supabase: 'supabase',              // logo Supabase
  PostgreSQL: 'postgresql',          // logo PostgreSQL
  MySQL: 'mysql',                    // logo MySQL
  'Gemini API': 'googlegemini',      // logo Gemini API
  GitHub: 'github',                  // logo GitHub
  Gmail: 'gmail',                    // logo Gmail
  LinkedIn: 'linkedin',              // logo LinkedIn
  WhatsApp: 'whatsapp',              // logo WhatsApp
  'Google Play': 'googleplay',       // logo Google Play
  HTML: 'html5'                      // logo HTML
}                                    // akhir dari: pasangan nama yang tampil dengan nama logonya

export function Logo({ nama }) { // menampilkan satu logo
  const k = KUNCI[nama] || nama  // cari nama logonya
  // ↓ LinkedIn punya bentuk sendiri
  if (k === 'linkedin') return <svg viewBox={LOGO.linkedin.vb} aria-hidden="true" fill="currentColor">
    {/* ↓ gambar tiap bagian logonya */}
    {LOGO.linkedin.d.map((d, i) => <path key={i} d={d} />)}
  </svg> // akhir dari: LinkedIn punya bentuk sendiri
  // ↓ logo lainnya, kalau tidak ada tidak menampilkan apa apa
  return LOGO.logo[k] ? <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={LOGO.logo[k]} /></svg> : null
} // akhir dari: menampilkan satu logo

// ↓ daftar alat: logo dan namanya
export const Alat = ({ daftar }) => <ul className="alat">{daftar.map((a) => <li key={a}><Logo nama={a} />{a}</li>)}</ul>
