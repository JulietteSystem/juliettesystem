import AppShell from "../components/AppShell";
import { getCalendarEvents } from "@/lib/db/queries";

const dayLabels = ["LUN 10", "MAR 11", "MER 12", "GIO 13", "VEN 14"];

export default async function Page() {
  const events = await getCalendarEvents();

  return (
    <AppShell active="calendario">
      <div className="page genericPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">CALENDARIO</span>
            <h1>La settimana sotto controllo.</h1>
            <p>Sopralluoghi, riunioni e scadenze collegate ai progetti.</p>
          </div>
          <button type="button" className="primaryButton">＋ Nuovo evento</button>
        </div>
        <div className="calendarWeek">
          <div className="calendarTimes">
            <span>09:00</span>
            <span>11:00</span>
            <span>13:00</span>
            <span>15:00</span>
            <span>17:00</span>
          </div>
          {dayLabels.map((label, index) => (
            <div className="calendarDay" key={label}>
              <b>{label}</b>
              {events
                .filter((event) => event.dayIndex === index)
                .map((event) => (
                  <div
                    className={`calendarEvent ${event.colorClass}`}
                    key={event.id}
                    style={{ top: event.top }}
                  >
                    {event.title}
                    <small>{event.timeLabel}</small>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
