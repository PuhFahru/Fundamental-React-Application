import React, { createContext, useContext, useMemo, useState } from 'react';

const translations = {
  id: {
    appName: 'Aplikasi Catatan',
    navNotes: 'Catatan',
    navArchived: 'Arsip',
    navNew: 'Tambah',
    hello: 'Halo',
    logout: 'Keluar',
    theme: 'Tema',
    language: 'Bahasa',
    activeNotesTitle: 'Catatan Aktif',
    activeNotesDescription: 'Lihat, cari, dan buka detail catatanmu tanpa pindah halaman penuh.',
    archivedNotesTitle: 'Arsip Catatan',
    archivedNotesDescription: 'Catatan yang sudah kamu arsipkan akan muncul di sini.',
    searchActivePlaceholder: 'Cari berdasarkan judul...',
    searchArchivedPlaceholder: 'Cari judul di arsip...',
    emptyNotes: 'Tidak ada catatan',
    emptyArchived: 'Arsip kosong',
    addNoteTitle: 'Buat Catatan Baru',
    addNoteDescription: 'Tulis judul dan isi catatan, lalu simpan ke daftar aktif.',
    titlePlaceholder: 'Ini judulnya...',
    bodyPlaceholder: 'Tuliskan catatanmu di sini...',
    remainingCharacters: 'Sisa karakter judul',
    save: 'Simpan',
    loading: 'Memuat...',
    loadingNotes: 'Sedang memuat catatan...',
    loadingDetail: 'Sedang memuat detail catatan...',
    loginTitle: 'Masuk ke akun',
    loginDescription: 'Masuk untuk mengakses seluruh catatan pribadimu.',
    registerTitle: 'Buat akun baru',
    registerDescription: 'Daftarkan akun untuk mulai menyimpan catatan secara online.',
    nameLabel: 'Nama',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Konfirmasi Password',
    loginButton: 'Masuk',
    registerButton: 'Daftar',
    loginLinkPrompt: 'Belum punya akun?',
    registerLinkPrompt: 'Sudah punya akun?',
    loginLink: 'Daftar di sini',
    registerLink: 'Masuk di sini',
    passwordMismatch: 'Konfirmasi password harus sama dengan password.',
    noteNotFoundTitle: 'Catatan tidak ditemukan',
    noteNotFoundDescription: 'ID catatan yang kamu akses tidak tersedia atau sudah dihapus.',
    backToHome: 'Kembali ke daftar catatan',
    archive: 'Arsip',
    unarchive: 'Batal Arsip',
    delete: 'Hapus',
    notFoundTitle: '404',
    notFoundDescription: 'Halaman yang kamu cari tidak ditemukan.',
    goHome: 'Kembali ke halaman utama',
  },
  en: {
    appName: 'Notes App',
    navNotes: 'Notes',
    navArchived: 'Archived',
    navNew: 'New',
    hello: 'Hello',
    logout: 'Logout',
    theme: 'Theme',
    language: 'Language',
    activeNotesTitle: 'Active Notes',
    activeNotesDescription: 'Browse, search, and open note details without a full page refresh.',
    archivedNotesTitle: 'Archived Notes',
    archivedNotesDescription: 'Your archived notes will appear here.',
    searchActivePlaceholder: 'Search by title...',
    searchArchivedPlaceholder: 'Search archived titles...',
    emptyNotes: 'No notes available',
    emptyArchived: 'Archive is empty',
    addNoteTitle: 'Create a New Note',
    addNoteDescription: 'Write a title and note content, then save it to active notes.',
    titlePlaceholder: 'Your title goes here...',
    bodyPlaceholder: 'Write your note here...',
    remainingCharacters: 'Remaining title characters',
    save: 'Save',
    loading: 'Loading...',
    loadingNotes: 'Loading notes...',
    loadingDetail: 'Loading note detail...',
    loginTitle: 'Sign in to your account',
    loginDescription: 'Sign in to access all your personal notes.',
    registerTitle: 'Create a new account',
    registerDescription: 'Register an account to start saving notes online.',
    nameLabel: 'Name',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Confirm Password',
    loginButton: 'Login',
    registerButton: 'Register',
    loginLinkPrompt: 'Do not have an account yet?',
    registerLinkPrompt: 'Already have an account?',
    loginLink: 'Register here',
    registerLink: 'Login here',
    passwordMismatch: 'Password confirmation must match the password.',
    noteNotFoundTitle: 'Note not found',
    noteNotFoundDescription: 'The note ID you requested is unavailable or has been deleted.',
    backToHome: 'Back to notes list',
    archive: 'Archive',
    unarchive: 'Restore',
    delete: 'Delete',
    notFoundTitle: '404',
    notFoundDescription: 'The page you are looking for could not be found.',
    goHome: 'Back to home page',
  },
};

const LocaleContext = createContext(null);

function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => localStorage.getItem('locale') || 'id');

  const toggleLocale = () => {
    setLocale((prevLocale) => {
      const newLocale = prevLocale === 'id' ? 'en' : 'id';
      localStorage.setItem('locale', newLocale);
      return newLocale;
    });
  };

  const value = useMemo(
    () => ({
      locale,
      toggleLocale,
      text: translations[locale],
    }),
    [locale],
  );

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

function useLocaleContext() {
  return useContext(LocaleContext);
}

export { LocaleProvider, useLocaleContext };
