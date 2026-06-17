import type { IncomingMessage, ServerResponse } from 'node:http';

const COZE_AUTH_TOKEN = process.env.COZE_AUTH_TOKEN ?? 'pat_GPLg5pLg7j6pyJx3Ev1VdHfBxkeTGrBynfkRz888D9WxQ4bG8lSaqhJ52mnhYdmd';
const COZE_STREAM_URL = 'https://z94mvp2yjk.coze.site/stream_run';

function readRequestBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];

    req.on('data', chunk => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function writeCorsHeaders(res: ServerResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const streamRes = res as ServerResponse & { flush?: () => void };

  try {
    writeCorsHeaders(streamRes);

    if (req.method === 'OPTIONS') {
      streamRes.statusCode = 204;
      streamRes.end();
      return;
    }

    if (req.method !== 'POST') {
      streamRes.statusCode = 405;
      streamRes.end('Method Not Allowed');
      return;
    }

    const requestBody = await readRequestBody(req);
    const upstream = await fetch(COZE_STREAM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
        'Accept-Encoding': 'identity',
        Authorization: `Bearer ${COZE_AUTH_TOKEN}`,
      },
      body: requestBody,
    });

    streamRes.statusCode = upstream.status;
    streamRes.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    streamRes.setHeader('Cache-Control', 'no-cache, no-transform');
    streamRes.setHeader('Connection', 'keep-alive');
    streamRes.setHeader('X-Accel-Buffering', 'no');
    streamRes.removeHeader('Content-Encoding');
    streamRes.removeHeader('Content-Length');
    streamRes.flushHeaders();

    if (!upstream.body) {
      streamRes.end();
      return;
    }

    const reader = upstream.body.getReader();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      streamRes.write(Buffer.from(value));
      streamRes.flush?.();
    }

    streamRes.end();
  } catch (error) {
    console.error('Coze stream proxy error:', error);

    if (!streamRes.headersSent) {
      writeCorsHeaders(streamRes);
      streamRes.statusCode = 500;
      streamRes.setHeader('Content-Type', 'application/json; charset=utf-8');
      streamRes.end(
        JSON.stringify({
          error: 'stream_proxy_error',
          message: error instanceof Error ? error.message : 'Unknown stream proxy error',
        }),
      );
      return;
    }

    streamRes.end();
  }
}
