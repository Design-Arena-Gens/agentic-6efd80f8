"use client";
import { useState } from 'react';

export function HelpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus("sending");
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus("sent");
      setMessage("");
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section className="card">
      <h2 className="section-title">Fale conosco</h2>
      <form onSubmit={onSubmit} className="grid" style={{ gridTemplateColumns: '1fr' }}>
        <input className="input" placeholder="Seu nome" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Seu e-mail" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea className="input" placeholder="Como podemos ajudar?" rows={5} value={message} onChange={e=>setMessage(e.target.value)} />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="button" disabled={status === 'sending' || !name || !email || !message}>
            {status === 'sending' ? 'Enviando?' : 'Enviar'}
          </button>
          {status === 'sent' && <span className="small" style={{ color: '#16a34a' }}>Mensagem enviada! Responderemos em breve.</span>}
          {status === 'error' && <span className="small" style={{ color: '#b91c1c' }}>N?o foi poss?vel enviar. Tente novamente.</span>}
        </div>
      </form>
    </section>
  );
}
