import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

let cachedBase64: string | null = null;

export async function GET() {
  if (!cachedBase64) {
    const filePath = path.join(process.cwd(), 'src', 'data', 'sebelah-mata.bin');
    const buf = await readFile(filePath);
    cachedBase64 = buf.toString('base64');
  }

  return NextResponse.json(
    { audio: cachedBase64 },
    {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    }
  );
}
