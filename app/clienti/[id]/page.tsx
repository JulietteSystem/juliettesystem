import Link from "next/link";
import { notFound } from "next/navigation";
import AppChrome from "../../components/AppChrome";
import ClientDetailView from "../../components/client/ClientDetailView";
import { getAllClientIds, getClientById } from "../../data/clients";

export function generateStaticParams() {
  return getAllClientIds().map((id) => ({ id }));
}

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = getClientById(id);

  if (!client) {
    notFound();
  }

  return (
    <AppChrome active="clienti">
      <div className="page clientDetailPage">
        <div className="projectBreadcrumb">
          <Link href="/clienti">Clienti</Link>
          <span>›</span>
          <b>{client.name}</b>
        </div>
        <ClientDetailView client={client} />
      </div>
    </AppChrome>
  );
}
