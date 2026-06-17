import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import type { Connect, Plugin } from "vite"
import type { ServerResponse } from "node:http"
import { inspectAttr } from 'kimi-plugin-inspect-react'

const cozeAuthToken = 'pat_GPLg5pLg7j6pyJx3Ev1VdHfBxkeTGrBynfkRz888D9WxQ4bG8lSaqhJ52mnhYdmd'
const cozeStreamUrl = 'https://z94mvp2yjk.coze.site/stream_run'

function readRequestBody(req: NodeJS.ReadableStream) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = []

    req.on('data', chunk => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function writeCorsHeaders(res: ServerResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept')
}

const proxyCozeStream: Connect.SimpleHandleFunction = async (req, res) => {
  const streamRes = res as ServerResponse & { flush?: () => void }

  try {
    writeCorsHeaders(streamRes)

    if (req.method === 'OPTIONS') {
      streamRes.statusCode = 204
      streamRes.end()
      return
    }

    if (req.method !== 'POST') {
      streamRes.statusCode = 405
      streamRes.end('Method Not Allowed')
      return
    }

    const requestBody = await readRequestBody(req)
    const upstream = await fetch(cozeStreamUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
        'Accept-Encoding': 'identity',
        Authorization: `Bearer ${cozeAuthToken}`,
      },
      body: requestBody,
    })

    streamRes.statusCode = upstream.status
    streamRes.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
    streamRes.setHeader('Cache-Control', 'no-cache, no-transform')
    streamRes.setHeader('Connection', 'keep-alive')
    streamRes.setHeader('X-Accel-Buffering', 'no')
    streamRes.removeHeader('Content-Encoding')
    streamRes.removeHeader('Content-Length')
    streamRes.flushHeaders()

    if (!upstream.body) {
      streamRes.end()
      return
    }

    const reader = upstream.body.getReader()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      streamRes.write(Buffer.from(value))
      streamRes.flush?.()
    }

    streamRes.end()
  } catch (error) {
    console.error('Coze stream proxy error:', error)

    if (!streamRes.headersSent) {
      writeCorsHeaders(streamRes)
      streamRes.statusCode = 500
      streamRes.setHeader('Content-Type', 'application/json; charset=utf-8')
      streamRes.end(JSON.stringify({
        error: 'stream_proxy_error',
        message: error instanceof Error ? error.message : 'Unknown stream proxy error',
      }))
      return
    }

    streamRes.end()
  }
}

function cozeStreamProxyPlugin(): Plugin {
  return {
    name: 'coze-stream-proxy',
    configureServer(server) {
      server.middlewares.use('/api/coze/stream_run', proxyCozeStream)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/coze/stream_run', proxyCozeStream)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [cozeStreamProxyPlugin(), inspectAttr(), react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
