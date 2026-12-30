import { useState } from "react";
import { MOVES, STATUSES, type Request, type Status } from "./events";
import { useText } from "./language";
import { MoveButtons } from "./MoveButtons";

interface Props {
  requests: Request[];
  readOnly: boolean;
  onMove: (id: string, to: Status) => void;
  onOpen: (id: string) => void;
}

export function Board({ requests, readOnly, onMove, onOpen }: Props) {
  const text = useText();
  const [dragged, setDragged] = useState<Request | null>(null);

  return (
    <div className="board">
      {STATUSES.map((status) => {
        const inColumn = requests.filter((request) => request.status === status);
        const accepts = dragged && MOVES[dragged.status].includes(status);
        return (
          <section
            key={status}
            aria-labelledby={`column-${status}`}
            className={accepts ? "column accepts" : "column"}
            // Every column takes the drop, so that a move that is not allowed can be explained.
            onDragOver={(event) => dragged && event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              if (dragged) onMove(dragged.id, status);
              setDragged(null);
            }}
          >
            <h2>
              <span id={`column-${status}`}>{text.status(status)}</span>{" "}
              <span className="count">{inColumn.length}</span>
            </h2>
            {inColumn.length === 0 && <p className="empty">{text.empty}</p>}
            <ul>
              {inColumn.map((request) => (
                <li
                  key={request.id}
                  className={`card ${request.priority}`}
                  draggable={!readOnly}
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", request.id); // Firefox needs some data
                    setDragged(request);
                  }}
                  onDragEnd={() => setDragged(null)}
                >
                  <h3>
                    <button id={`request-${request.id}`} className="open" onClick={() => onOpen(request.id)}>
                      {text.words(request.title)}
                    </button>
                  </h3>
                  <p className="facts">
                    <span className="priority">{text.priorities[request.priority]}</span>
                    <span>{request.person ?? text.nobody}</span>
                  </p>
                  <MoveButtons request={request} disabled={readOnly} onMove={(to) => onMove(request.id, to)} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
