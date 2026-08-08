import type { ClientDetail } from "@/lib/db/types";
import { getInitials } from "@/lib/db/format";
import EditClientButton from "../forms/EditClientButton";

type ClientHeaderProps = {
  client: ClientDetail;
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
      <EditClientButton client={client} />
    </div>
  );
}
