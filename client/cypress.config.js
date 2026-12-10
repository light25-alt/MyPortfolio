import { defineConfig } from 'cypress'

export default defineConfig({
  video: true,
  viewportWidth: 1280,
  viewportHeight: 800,
  e2e: { baseUrl: 'http://localhost:5173', supportFile: false }
})
