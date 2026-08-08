import type { Client } from "../../data/clients";
import { getInitials } from "../../data/clients";

type ClientHeaderProps = {
  client: Client;
};

export default function ClientHeader({ client }: ClientHeaderProps) {
  return (
    <div className="clientDetailHero">
      <div className="clientIdentity">
        <div className="clientAvatar big">{getInitials(client.name)}</div>
        <div>
          <span className="eyebrow">CLIENTE</span>
          <h1>{client.name}</h1>
          <p>{client.subtitle}</p>
          <div className="clientHeaderMeta">
            <span>{client.city}</span>
            <span>{client.phone}</span>
            <span>{client.email}</span>
          </div>
        </div>
      </div>
      <button type="button" className="softButton">
        Modifica cliente
      </button>
    </div>
  );
}
