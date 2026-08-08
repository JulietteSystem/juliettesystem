"use client";

export const clientTabLabels = [
  "Panoramica",
  "Progetti",
  "Documenti",
  "Attività",
  "Preventivi",
  "Cronologia",
] as const;

export type ClientTab = (typeof clientTabLabels)[number];

type ClientTabsProps = {
  active: ClientTab;
  onChange: (tab: ClientTab) => void;
};

export default function ClientTabs({ active, onChange }: ClientTabsProps) {
  return (
    <div className="projectTabs clientTabs" role="tablist" aria-label="Sezioni cliente">
      {clientTabLabels.map((label) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={active === label}
          className={active === label ? "active" : ""}
          onClick={() => onChange(label)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
