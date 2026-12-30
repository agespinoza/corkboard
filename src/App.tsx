import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Board } from "./Board";
import { MOVES, replay, type Person, type Priority, type Request, type Status } from "./events";
import { filterRequests, NO_FILTERS, readFilters, writeFilters } from "./filters";
import { fill, isLanguage, LanguageContext, LANGUAGES, pickLanguage, translator } from "./language";
import { NewRequest } from "./NewRequest";
import { RequestDetails } from "./RequestDetails";
import type { Store } from "./store";
import { TimeSlider } from "./TimeSlider";
import { Toolbar } from "./Toolbar";

export function App({ store }: { store: Store }) {
  const events = useSyncExternalStore(store.subscribe, store.get);
  const [language, setLanguage] = useState(() => pickLanguage(location.search, localStorage.getItem("language")));
  const [filters, setFilters] = useState(() => readFilters(location.search));
  const [moment, setMoment] = useState<number | null>(null); // how many events to show; null is now
  const [open, setOpen] = useState<string | null>(null); // a request id, or "new" for the form
  const [notice, setNotice] = useState("");
  const focusNext = useRef<string | null>(null);

  const text = useMemo(() => translator(language), [language]);
  const visibleEvents = useMemo(() => (moment === null ? events : events.slice(0, moment)), [events, moment]);
  const requests = useMemo(() => replay(visibleEvents), [visibleEvents]);
  const titleOf = (request: Request) => text.words(request.title);
  const shown = filterRequests(requests, filters, titleOf);
  const openRequest = requests.find((request) => request.id === open);

  useEffect(() => {
    document.documentElement.lang = text.locale;
    document.title = `Corkboard · ${text.title}`;
  }, [text]);

  useEffect(() => {
    const address = writeFilters(location.search, filters);
    history.replaceState(null, "", address || location.pathname);
  }, [filters]);

  // A moved card is drawn again in another column. Without this, the keyboard would lose its place.
  useEffect(() => {
    if (focusNext.current === null) return;
    document.getElementById(`request-${focusNext.current}`)?.focus();
    focusNext.current = null;
  });

  function changeLanguage(value: string) {
    if (!isLanguage(value)) return;
    setLanguage(value);
    setNotice("");
    localStorage.setItem("language", value);
    const address = new URL(location.href);
    address.searchParams.set("lang", value);
    history.replaceState(null, "", address);
  }

  function move(id: string, to: Status) {
    const request = requests.find((each) => each.id === id);
    if (!request || moment !== null || request.status === to) return;
    const values = { title: titleOf(request), status: text.status(to) };
    if (!MOVES[request.status].includes(to)) return setNotice(fill(text.notAllowed, values));
    store.add({ request: id, at: Date.now(), type: "moved", to });
    setNotice(fill(text.moved, values));
    close(id); // behind an open dialog, the card and the announcement could not be reached
  }

  function create(title: string, priority: Priority) {
    const id = crypto.randomUUID();
    store.add({ request: id, at: Date.now(), type: "created", title: { typed: title }, priority });
    setNotice(fill(text.created, { title }));
    setFilters(NO_FILTERS); // or the new request might be hidden
    close(id);
  }

  function close(focus: string | null) {
    focusNext.current = focus;
    setOpen(null);
  }

  return (
    <LanguageContext value={text}>
      <header>
        <a className="brand" href="./">
          <img src="logo.svg" alt="" width="40" height="40" />
          <strong>Corkboard</strong>
        </a>
        <a className="portfolio" href="https://agespinoza.com/">
          {text.portfolio}
        </a>
        <select aria-label={text.language} value={language} onChange={(event) => changeLanguage(event.target.value)}>
          {Object.entries(LANGUAGES).map(([code, { name }]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </header>

      <main>
        <h1>{text.title}</h1>
        <p className="intro">{text.intro}</p>
        <Toolbar filters={filters} onChange={setFilters} onAdd={() => setOpen("new")} readOnly={moment !== null} />
        <TimeSlider events={events} moment={moment} onChange={setMoment} />
        <p className="notice" role="status">
          {moment === null ? notice : text.readOnly}
        </p>
        <Board requests={shown} readOnly={moment !== null} onMove={move} onOpen={setOpen} />
        <footer>
          <p>{text.note}</p>
          <button
            disabled={store.isSample()}
            onClick={() => {
              store.reset();
              setMoment(null);
              setNotice(text.wasReset);
            }}
          >
            {text.reset}
          </button>
        </footer>
      </main>

      {open === "new" && <NewRequest onCreate={create} onClose={() => close(null)} />}
      {openRequest && (
        <RequestDetails
          request={openRequest}
          events={visibleEvents.filter((event) => event.request === openRequest.id)}
          readOnly={moment !== null}
          onMove={(to) => move(openRequest.id, to)}
          onAssign={(person: Person | null) =>
            store.add({ request: openRequest.id, at: Date.now(), type: "assigned", person })
          }
          onComment={(typed) =>
            store.add({ request: openRequest.id, at: Date.now(), type: "commented", text: { typed } })
          }
          onClose={() => close(openRequest.id)}
        />
      )}
    </LanguageContext>
  );
}
