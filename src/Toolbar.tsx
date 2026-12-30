import { PEOPLE, PRIORITIES } from "./events";
import { NO_FILTERS, type Filters } from "./filters";
import { useText } from "./language";

interface Props {
  filters: Filters;
  readOnly: boolean;
  onChange: (filters: Filters) => void;
  onAdd: () => void;
}

export function Toolbar({ filters, readOnly, onChange, onAdd }: Props) {
  const text = useText();
  const isFiltered = Boolean(filters.words || filters.person || filters.priority);
  return (
    <div className="toolbar">
      <label>
        {text.search}
        <input
          type="search"
          value={filters.words}
          onChange={(event) => onChange({ ...filters, words: event.target.value })}
        />
      </label>
      <label>
        {text.person}
        <select
          value={filters.person}
          onChange={(event) => onChange({ ...filters, person: event.target.value as Filters["person"] })}
        >
          <option value="">{text.anyone}</option>
          <option value="nobody">{text.nobody}</option>
          {PEOPLE.map((person) => (
            <option key={person}>{person}</option>
          ))}
        </select>
      </label>
      <label>
        {text.priority}
        <select
          value={filters.priority}
          onChange={(event) => onChange({ ...filters, priority: event.target.value as Filters["priority"] })}
        >
          <option value="">{text.any}</option>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {text.priorities[priority]}
            </option>
          ))}
        </select>
      </label>
      <button disabled={!isFiltered} onClick={() => onChange(NO_FILTERS)}>
        {text.clear}
      </button>
      <button className="main" disabled={readOnly} onClick={onAdd}>
        {text.add}
      </button>
    </div>
  );
}
