import type { BoardEvent } from "./events";
import { useText } from "./language";

interface Props {
  events: readonly BoardEvent[];
  moment: number | null;
  onChange: (moment: number | null) => void;
}

/** Each step of the slider is one event, so every change on the board can be seen. */
export function TimeSlider({ events, moment, onChange }: Props) {
  const text = useText();
  const last = moment === null ? undefined : events[moment - 1];
  const label = last ? text.date(last.at) : text.now;
  return (
    <div className="time">
      <label>
        {text.time}
        <input
          type="range"
          min={1}
          max={events.length}
          value={moment ?? events.length}
          aria-valuetext={label}
          onChange={(event) => {
            const value = event.target.valueAsNumber;
            onChange(value === events.length ? null : value);
          }}
        />
      </label>
      {/* Not an <output>: the slider already says this to screen readers. */}
      <span className="moment" aria-hidden="true">
        {label}
      </span>
      <button disabled={moment === null} onClick={() => onChange(null)}>
        {text.backToNow}
      </button>
    </div>
  );
}
