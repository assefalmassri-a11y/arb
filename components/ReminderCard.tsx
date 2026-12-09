'use client';
import { useEffect, useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import Panel from './Panel';
import { canNotify, disableNotify, downloadCalendar, enableNotify, loadReminder } from '@/lib/reminder';

const HOURS = Array.from({ length: 24 }, (_, h) => h);

/** Daily study reminder: a repeating calendar event everywhere, plus a notification where supported. */
export default function ReminderCard({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [hour, setHour] = useState(19);
  const [notify, setNotify] = useState(false);
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    const r = loadReminder();
    if (r) {
      setHour(r.hour);
      setNotify(r.notify);
    }
    canNotify().then(setSupported);
  }, []);
  return (
    <Panel
      id="reminder"
      icon="⏰"
      tone={notify ? 'good' : 'neutral'}
      title={d.reminderTitle}
      status={notify ? `${d.notifyActive} · ${String(hour).padStart(2, '0')}:00` : d.reminderIntro}
    >
      <div className="panel-actions">
        <label className="reminder-time">
          {d.reminderTime}{' '}
          <select value={hour} onChange={(e) => setHour(Number(e.target.value))} dir="ltr">
            {HOURS.map((h) => (
              <option key={h} value={h}>
                {String(h).padStart(2, '0')}:00
              </option>
            ))}
          </select>
        </label>
        <button className="btn secondary" onClick={() => downloadCalendar(hour, d.reminderMsgTitle, d.reminderMsgBody)}>
          📅 {d.addCalendar}
        </button>
        {supported &&
          (notify ? (
            <button className="btn secondary" onClick={() => disableNotify().then(() => setNotify(false))}>
              {d.notifyOff}
            </button>
          ) : (
            <button
              className="btn primary"
              onClick={() => enableNotify(hour, d.reminderMsgTitle, d.reminderMsgBody).then(setNotify)}
            >
              🔔 {d.notifyOn}
            </button>
          ))}
      </div>
      {supported === false && <p className="panel-note">{d.notifyUnsupported}</p>}
    </Panel>
  );
}
