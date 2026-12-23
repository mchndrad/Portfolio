// BERKAS INI: data yang dipakai bersama semua bagian web, seperti bahasa

import { createContext, useContext } from 'react' // alat React untuk berbagi data ke semua bagian
export const Konteks = createContext(null)        // wadah data bersama (bahasa, halaman yang dibuka, fungsi pindah halaman)
export const useWeb = () => useContext(Konteks)   // cara singkat mengambil data bersama itu di berkas lain
