import type { ClientDetail } from "@/lib/db/types";

type ClientKpiCardsProps = {
  kpis: ClientDetail["kpis"];
};

const kpiItems = [
  { key: "activeProjects", label: "Progetti attivi" },
  { key: "documents", label: "Documenti" },
  { key: "openActivities", label: "Attività aperte" },
  { key: "lastContact", label: "Ultimo contatto" },
] as const;

export default function ClientKpiCards({ kpis }: ClientKpiCardsProps) {
  return (
    <div className="memberMetrics clientKpiCards">
      {kpiItems.map(({ key, label }) => {
        const kpi = kpis[key];
        return (
          <div key={key}>
            <span>{label}</span>
            <strong>{kpi.value}</strong>
            <small>{kpi.detail}</small>
          </div>
        );
      })}
    </div>
  );
}
