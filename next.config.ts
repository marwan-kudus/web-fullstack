// next.config.ts

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Tambahkan bagian turbopack di sini
  turbopack: {
    // Menetapkan folder saat ini (proyek web-fullstack) sebagai root workspace.
    // Ini menyelesaikan masalah konflik package-lock.json.
    root: './',
  },
  /* config options lainnya di sini, jika ada */
};

export default nextConfig;
