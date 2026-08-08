import AppShell from "../components/AppShell";
import AttivitaClient from "./AttivitaClient";
import { getTasksList } from "@/lib/db/queries";

export default async function Page() {
  const tasks = await getTasksList();

  return (
    <AppShell active="attivita">
      <AttivitaClient tasks={tasks} />
    </AppShell>
  );
}
