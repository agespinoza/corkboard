import type { BoardEvent, Person, Priority, Status } from "./events";
import type { SampleText } from "./messages/en";

const HOUR = 3_600_000;

/** The invented history of the last ten days. The numbers are hours before now. */
export function sampleEvents(now: number): BoardEvent[] {
  const events: BoardEvent[] = [];
  const at = (hoursAgo: number) => now - hoursAgo * HOUR;
  const create = (request: SampleText, hoursAgo: number, priority: Priority = "normal") =>
    events.push({ request, at: at(hoursAgo), type: "created", title: { sample: request }, priority });
  const assign = (request: SampleText, hoursAgo: number, person: Person) =>
    events.push({ request, at: at(hoursAgo), type: "assigned", person });
  const move = (request: SampleText, hoursAgo: number, to: Status) =>
    events.push({ request, at: at(hoursAgo), type: "moved", to });
  const comment = (request: SampleText, hoursAgo: number, text: SampleText) =>
    events.push({ request, at: at(hoursAgo), type: "commented", text: { sample: text } });

  create("printer", 240);
  assign("printer", 236, "Omar");
  move("printer", 235, "progress");
  comment("printer", 190, "tested");
  move("printer", 189, "done");

  create("clock", 230, "low");
  create("projector", 214);
  assign("projector", 210, "Priya");
  move("projector", 209, "progress");
  comment("projector", 164, "part");
  move("projector", 163, "waiting");

  create("ramp", 170, "urgent");
  assign("ramp", 169, "Ines");
  move("ramp", 168, "progress");
  move("ramp", 146, "done");

  create("cart", 150, "low");
  assign("cart", 142, "Tom");
  move("cart", 141, "progress");
  move("cart", 118, "done");

  create("signs", 120);
  assign("signs", 116, "Priya");
  move("signs", 98, "progress");

  create("leak", 75, "urgent");
  assign("leak", 74, "Omar");
  move("leak", 73, "progress");
  comment("leak", 50, "roof");
  move("leak", 49, "waiting");

  create("wifi", 52, "urgent");
  assign("wifi", 48, "Tom");
  move("wifi", 47, "progress");

  create("door", 30);
  create("chairs", 27);
  assign("chairs", 26, "Ines");
  create("lamp", 6);
  create("plants", 3, "low");

  return events.sort((a, b) => a.at - b.at);
}
