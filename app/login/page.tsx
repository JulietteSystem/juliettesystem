import Link from "next/link";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="loginPage">
      <section className="loginCard">
        <img className="loginLogo" src="/juliettesystem-logo.png" alt="Logo JulietteSystem" />
        <div className="loginBrand">JulietteSystem</div>
        <div className="loginPayoff">Organizza. Semplifica. Costruisci.</div>
        <h1>Bentornata.</h1>
        <p>Accedi al tuo spazio di lavoro.</p>
        <LoginForm />
        <small className="loginFooter">JulietteSystem · Workspace per professionisti</small>
      </section>
      <aside className="loginVisual">
        <div className="visualBadge">IL TUO LAVORO, CONNESSO</div>
        <h2>Più ordine.<br/>Più controllo.<br/><em>Più tempo.</em></h2>
        <p>Progetti, attività, documenti e scadenze in un unico sistema.</p>
        <div className="visualGrid"><span>PROGETTI</span><span>DOCUMENTI</span><span>ATTIVITÀ</span><span>CLIENTI</span></div>
      </aside>
    </main>
  );
}
