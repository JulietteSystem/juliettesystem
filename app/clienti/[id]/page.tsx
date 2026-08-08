import Link from "next/link";
import { notFound } from "next/navigation";
import AppShell from "../../components/AppShell";
import ClientDetailView from "../../components/client/ClientDetailView";
import { getAllClientSlugs, getClientDetailBySlug } from "@/lib/db/queries";

export async function generateStaticParams() {
  const slugs = await getAllClientSlugs();
  return slugs.map((id) => ({ id }));
}

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = await getClientDetailBySlug(id);

  if (!client) {
    notFound();
  }

  return (
    <AppShell active="clienti">
      <div className="page clientDetailPage">
        <div className="projectBreadcrumb">
          <Link href="/clienti">Clienti</Link>
          <span>›</span>
          <b>{client.name}</b>
        </div>
        <ClientDetailView client={client} />
      </div>
    </AppShell>
  );
}
