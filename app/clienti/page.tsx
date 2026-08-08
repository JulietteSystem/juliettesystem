import Link from "next/link";
import AppChrome from "../components/AppChrome";
import { clients, getInitials } from "../data/clients";

export default function Page() {
  return (
    <AppChrome active="clienti">
      <div className="page genericPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">CLIENTI</span>
            <h1>Persone, progetti, storia.</h1>
            <p>Ogni contatto è collegato a ciò che conta davvero.</p>
          </div>
          <button type="button" className="primaryButton">
            ＋ Nuovo cliente
          </button>
        </div>
        <div className="clientGrid">
          {clients.map((client) => (
            <Link href={`/clienti/${client.id}`} className="clientCard" key={client.id}>
              <div className="clientAvatar">{getInitials(client.name)}</div>
              <h2>{client.name}</h2>
              <p>{client.city}</p>
              <div>
                <span>Progetto attivo</span>
                <b>{client.activeProject}</b>
              </div>
              <small>Ultimo contatto · {client.lastContact}</small>
              <em>Apri cliente →</em>
            </Link>
          ))}
        </div>
      </div>
    </AppChrome>
  );
}
