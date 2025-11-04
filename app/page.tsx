import { FAQ } from "../components/FAQ";
import { HelpForm } from "../components/HelpForm";

export default function Page() {
  return (
    <div className="grid">
      <section className="card" style={{ gridColumn: '1 / -1' }}>
        <h2 className="section-title">Como podemos ajudar?</h2>
        <p className="small">Bem-vindo ao seu portal de suporte em Portugu?s. Busque respostas e fale conosco.</p>
      </section>
      <FAQ />
      <HelpForm />
    </div>
  );
}
