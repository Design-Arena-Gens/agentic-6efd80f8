import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: 'Campos obrigat?rios' }, { status: 400 });
    }
    // Demo: sem persist?ncia. Apenas logamos no servidor.
    console.log('[Contato]', { name, email, message, at: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'Falha ao processar' }, { status: 500 });
  }
}
