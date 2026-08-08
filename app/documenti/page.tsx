import AppShell from "../components/AppShell";
import DocumentiClient from "./DocumentiClient";
import { getDocumentsList } from "@/lib/db/queries";

export default async function Page() {
  const docs = await getDocumentsList();

  return (
    <AppShell active="documenti">
      <DocumentiClient docs={docs} />
    </AppShell>
  );
}
