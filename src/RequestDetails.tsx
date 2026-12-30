import type { SubmitEvent } from "react";
import { PEOPLE, type BoardEvent, type Person, type Request, type Status } from "./events";
import { fill, useText } from "./language";
import { Modal } from "./Modal";
import { MoveButtons } from "./MoveButtons";

interface Props {
  request: Request;
  events: BoardEvent[];
  readOnly: boolean;
  onMove: (to: Status) => void;
  onAssign: (person: Person | null) => void;
  onComment: (text: string) => void;
  onClose: () => void;
}

export function RequestDetails({ request, events, readOnly, onMove, onAssign, onComment, onClose }: Props) {
  const text = useText();

  function comment(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onComment(String(new FormData(event.currentTarget).get("comment")).trim());
    event.currentTarget.reset();
  }

  return (
    <Modal title={text.words(request.title)} onClose={onClose}>
      <p className={`facts ${request.priority}`}>
        <span className="priority">{text.priorities[request.priority]}</span>
        <span>{text.status(request.status)}</span>
      </p>
      <MoveButtons request={request} disabled={readOnly} onMove={onMove} />
      <label>
        {text.person}
        <select
          value={request.person ?? ""}
          disabled={readOnly}
          onChange={(event) => onAssign((event.target.value || null) as Person | null)}
        >
          <option value="">{text.nobody}</option>
          {PEOPLE.map((person) => (
            <option key={person}>{person}</option>
          ))}
        </select>
      </label>
      <form onSubmit={comment}>
        <label>
          {text.comment}
          <input name="comment" required maxLength={300} pattern=".*\S.*" autoComplete="off" disabled={readOnly} />
        </label>
        <button disabled={readOnly}>{text.addComment}</button>
      </form>
      <h3>{text.history}</h3>
      <ol className="history" reversed>
        {events.toReversed().map((event) => (
          <li key={`${event.at} ${event.type}`}>
            {describe(event, text)} <time dateTime={new Date(event.at).toISOString()}>{text.date(event.at)}</time>
          </li>
        ))}
      </ol>
      <form method="dialog" className="actions">
        <button className="main">{text.close}</button>
      </form>
    </Modal>
  );
}

function describe(event: BoardEvent, text: ReturnType<typeof useText>): string {
  switch (event.type) {
    case "created":
      return text.events.created;
    case "moved":
      return fill(text.events.moved, { status: text.status(event.to) });
    case "assigned":
      return event.person ? fill(text.events.assigned, { person: event.person }) : text.events.unassigned;
    case "commented":
      return fill(text.events.commented, { text: text.words(event.text) });
  }
}
