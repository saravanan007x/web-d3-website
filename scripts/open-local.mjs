import { execFile } from 'node:child_process'
import { createServer } from 'vite'

const server = await createServer({ server: { host: '127.0.0.1', port: 5173 } })
await server.listen()
const url = server.resolvedUrls?.local[0] || 'http://127.0.0.1:5173/'
console.log(`Web D3 Tech is ready at ${url}`)
console.log('Keep this window open while using the website. Press Ctrl+C to stop.')
if (process.env.WEB_D3_NO_BROWSER !== '1') {
  execFile('cmd.exe', ['/d', '/s', '/c', `start "" "${url}"`], error => {
    if (error) console.error(`Could not open a browser automatically. Visit ${url}`)
  })
}
