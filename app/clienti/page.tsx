import Link from "next/link";
import AppShell from "../components/AppShell";
import NewClientButton from "../components/forms/NewClientButton";
import { getClientsList } from "@/lib/db/queries";
import { getInitials } from "@/lib/db/format";

export default async function Page() {
  const clients = await getClientsList();

  return (
    <AppShell active="clienti">
      <div className="page genericPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">CLIENTI</span>
            <h1>Persone, progetti, storia.</h1>
            <p>Ogni contatto è collegato a ciò che conta davvero.</p>
          </div>
          <NewClientButton />
        </div>
        <div className="clientGrid">
          {clients.map((client) => (
            <Link href={`/clienti/${client.slug}`} className="clientCard" key={client.slug}>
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
    </AppShell>
  );
}
