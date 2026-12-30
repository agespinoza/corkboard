import { MOVES, type Request, type Status } from "./events";
import { fill, useText } from "./language";

interface Props {
  request: Request;
  disabled: boolean;
  onMove: (to: Status) => void;
}

/** One button for each place where the request may go. Dragging is only a shortcut for these. */
export function MoveButtons({ request, disabled, onMove }: Props) {
  const text = useText();
  return (
    <div className="moves">
      <span aria-hidden="true">{text.moveTo}</span>
      {MOVES[request.status].map((to) => (
        <button
          key={to}
          disabled={disabled}
          aria-label={fill(text.move, { title: text.words(request.title), status: text.status(to) })}
          onClick={() => onMove(to)}
        >
          {text.status(to)}
        </button>
      ))}
    </div>
  );
}
