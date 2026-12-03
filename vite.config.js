import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const server = { port: 5182, strictPort: true, proxy: { '/api': 'http://127.0.0.1:8000' } }
export default defineConfig({ plugins: [react()], server, preview: server })
