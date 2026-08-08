"use client";

import { useState } from "react";
import type { Client } from "../../data/clients";
import ClientHeader from "./ClientHeader";
import ClientKpiCards from "./ClientKpiCards";
import ClientTabContent from "./ClientTabContent";
import ClientTabs, { type ClientTab } from "./ClientTabs";

type ClientDetailViewProps = {
  client: Client;
};

export default function ClientDetailView({ client }: ClientDetailViewProps) {
  const [activeTab, setActiveTab] = useState<ClientTab>("Panoramica");

  return (
    <>
      <ClientHeader client={client} />
      <ClientKpiCards kpis={client.kpis} />
      <ClientTabs active={activeTab} onChange={setActiveTab} />
      <ClientTabContent client={client} activeTab={activeTab} />
    </>
  );
}
