import { NextRequest, NextResponse } from 'next/server';
import Tesseract from 'tesseract.js';
export async function POST(req: NextRequest) {
    try {
        const file = (await req.formData()).get('image') as File;
        if (!file) return NextResponse.json({ error: 'No image' }, { status: 400 });
        const { data: { text } } = await Tesseract.recognize(Buffer.from(await file.arrayBuffer()), 'eng');
        return NextResponse.json({ rawText: text });
    } catch { return NextResponse.json({ error: 'Failed' }, { status: 500 }); }
}
