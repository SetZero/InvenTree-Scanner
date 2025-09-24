import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs';

export default defineConfig({
  server: {
    https: {
      key: fs.readFileSync('./dev-keys/key.pem'),
      cert: fs.readFileSync('./dev-keys/cert.pem'),
    },
    port: 3000,
    host: '0.0.0.0',  // listen on all network interfaces
  },
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})