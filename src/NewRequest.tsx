import type { SubmitEvent } from "react";
import { PRIORITIES, type Priority } from "./events";
import { useText } from "./language";
import { Modal } from "./Modal";

interface Props {
  onCreate: (title: string, priority: Priority) => void;
  onClose: () => void;
}

export function NewRequest({ onCreate, onClose }: Props) {
  const text = useText();

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onCreate(String(form.get("title")).trim(), form.get("priority") as Priority);
  }

  return (
    <Modal title={text.add} onClose={onClose}>
      <form onSubmit={submit}>
        <label>
          {text.what}
          {/* The pattern asks for something other than spaces. */}
          <input name="title" required maxLength={120} pattern=".*\S.*" autoComplete="off" />
        </label>
        <label>
          {text.priority}
          <select name="priority" defaultValue="normal">
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {text.priorities[priority]}
              </option>
            ))}
          </select>
        </label>
        <div className="actions">
          <button className="main">{text.create}</button>
          <button type="button" onClick={onClose}>
            {text.cancel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
