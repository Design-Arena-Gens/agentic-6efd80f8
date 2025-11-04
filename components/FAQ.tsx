export type FAQItem = { question: string; answer: string };

const defaultFaq: FAQItem[] = [
  { question: 'Como posso obter ajuda rapidamente?', answer: 'Use a busca acima ou envie uma mensagem pelo formul?rio. Respondemos em poucas horas.' },
  { question: 'Posso falar com um humano?', answer: 'Sim. Preencha o formul?rio de contato e nossa equipe retornar? por e-mail.' },
  { question: 'Meus dados ficam salvos?', answer: 'Somente processamos sua mensagem para resposta. N?o h? persist?ncia neste demo.' },
];

export function FAQ({ items = defaultFaq }: { items?: FAQItem[] }) {
  return (
    <section className="card">
      <h2 className="section-title">Perguntas frequentes</h2>
      <div className="grid">
        {items.map((f, i) => (
          <div key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge">FAQ</span>
              <h3 style={{ margin: '8px 0' }}>{f.question}</h3>
            </div>
            <p className="small">{f.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
