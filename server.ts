import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

// Audio TTS requires v1beta
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    timeout: 120_000,
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface DialogueLinePayload {
  speaker: string;
  voice: 'Puck' | 'Kore' | 'Zephyr' | 'Fenrir' | 'Charon';
  style: string;
  text: string;
}

const wavCache = new Map<string, Buffer>();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/tts/dialogue', async (req: Request, res: Response) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(500).json({
          error:
            'GEMINI_API_KEY belum tersedia di server. Silakan aktifkan mode Suara Peramban atau atur kunci API di Settings > Secrets.',
        });
        return;
      }

      const { cacheKey, speed, lines } = req.body as {
        cacheKey?: string;
        speed?: 'pelan' | 'normal';
        lines?: DialogueLinePayload[];
      };

      if (!Array.isArray(lines) || lines.length === 0 || lines.length > 10) {
        res.status(400).json({ error: 'Format dialog audio tidak valid.' });
        return;
      }

      const normalizedSpeed = speed === 'pelan' ? 'pelan' : 'normal';
      const fullCacheKey = cacheKey ? `${cacheKey}:${normalizedSpeed}` : '';

      if (fullCacheKey && wavCache.has(fullCacheKey)) {
        const cached = wavCache.get(fullCacheKey)!;
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Content-Length', String(cached.length));
        res.send(cached);
        return;
      }

      const uniqueSpeakers = new Map<string, 'Puck' | 'Kore' | 'Zephyr' | 'Fenrir' | 'Charon'>();
      for (const line of lines) {
        if (!line.speaker || !line.text) {
          res.status(400).json({ error: 'Setiap baris dialog harus memiliki pembicara dan teks.' });
          return;
        }
        const safeVoice =
          line.voice === 'Puck' ||
          line.voice === 'Kore' ||
          line.voice === 'Zephyr' ||
          line.voice === 'Fenrir' ||
          line.voice === 'Charon'
            ? line.voice
            : 'Kore';
        if (!uniqueSpeakers.has(line.speaker)) {
          uniqueSpeakers.set(line.speaker, safeVoice);
        }
      }

      const speedDirective =
        normalizedSpeed === 'pelan'
          ? 'Speak slowly and clearly in Indonesian for elementary school children.'
          : 'Speak naturally in Indonesian like real elementary school children.';

      const inputBlocks = lines.map((line) => ({
        type: 'text' as const,
        text: `${line.speaker}: ${line.text}`,
        annotations: [
          {
            type: 'speech_metadata' as const,
            speaker: line.speaker,
            style: `${line.style} ${speedDirective}`,
          },
        ],
      }));

      const speakersConfig = Array.from(uniqueSpeakers.entries()).map(([speaker, voice]) => ({
        speaker,
        voice,
      }));

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-tts',
        input: inputBlocks,
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: {
            speakers: speakersConfig,
          },
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({
          error: `Audio tidak berhasil dibuat oleh model TTS (status: ${interaction.status ?? 'unknown'}).`,
        });
        return;
      }

      const wavBuffer = Buffer.from(audio.data, 'base64');
      if (fullCacheKey) {
        wavCache.set(fullCacheKey, wavBuffer);
      }

      res.setHeader('Content-Type', audio.mime_type || 'audio/wav');
      res.setHeader('Content-Length', String(wavBuffer.length));
      res.send(wavBuffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal membuat suara dialog anak.';
      console.error('TTS error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pancasila Edumatrix server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
