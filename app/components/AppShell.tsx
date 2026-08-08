import type { ReactNode } from "react";
import AppChrome from "./AppChrome";
import { getSearchItems, getSessionProfile } from "@/lib/db/queries";

export default async function AppShell({
  active,
  children,
}: {
  active: string;
  children: ReactNode;
}) {
  const [profile, searchItems] = await Promise.all([
    getSessionProfile(),
    getSearchItems(),
  ]);

  return (
    <AppChrome active={active} profile={profile} searchItems={searchItems}>
      {children}
    </AppChrome>
  );
}
