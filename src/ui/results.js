import { teams } from "../sim/teams.js";
import {
  appendFinishers,
  classify,
  finishTime,
  classificationCSV,
  runOut,
} from "../sim/classification.js";
import { race, finishStage } from "../race.js";

function row(q) {
  const [name, main, trim] = teams[q.team];
  const hex = (n) => "#" + n.toString(16).padStart(6, "0");
  return `<tr ${q.id === 0 ? 'aria-current="true"' : ""}><td>${q.rank}</td><td><i style="--kit:${hex(main)};--trim:${hex(trim)}"></i>#${q.bib}</td><td>${name}${q.id === 0 ? " · You" : ""}</td><td>${q.rank === 1 ? finishTime(q.finish) : finishTime(q.gap, true)}</td></tr>`;
}

export function results(host, r, report) {
  const total = r.group.length;
  const rows = classify(r.group);
  const me = rows.find((q) => q.id === 0);
  host.innerHTML = `<div class="result-summary">
 <div><span>Place</span>${me.rank}<small> / ${total}</small></div>
 <div><span>Your time</span>${finishTime(me.finish)}</div>
 <div><span>${me.rank === 1 ? "Result" : "To winner"}</span>${me.rank === 1 ? "Winner" : finishTime(me.gap, true)}</div>
 </div>
 <div class="result-tabs" role="group" aria-label="Results view">
 <button aria-pressed="true">${r.practiceStart ? "Practice" : "Stage"}</button><button aria-pressed="false">My team</button><button aria-pressed="false">Ride data</button>
 </div>
 <div class="result-scroll" tabindex="0" role="region" aria-label="Stage standings">
 <table><thead><tr><th>Pos</th><th>Bib</th><th>Team</th><th>Time / gap</th></tr></thead><tbody></tbody></table>
 <div class="ride-report" hidden>${report}</div>
 </div>
 <div class="result-foot"><span role="status"></span><button class="find-rider">My place</button><button class="export" disabled>Save CSV</button></div>`;
  const get = (s) => host.querySelector(s);
  const list = get("tbody"),
    scroll = get(".result-scroll"),
    tabs = host.querySelectorAll(".result-tabs button");
  const download = get(".export"),
    find = get(".find-rider");
  let victory = me.rank === 1 ? get(".result-summary div:last-child") : null;
  let view = 0,
    printed = 0,
    worker,
    cancel;
  function update(batch) {
    if (batch) appendFinishers(rows, batch);
    // Second place can arrive in the same step or in a later worker batch.
    if (victory && rows.length > 1) {
      const margin = rows[1].gap;
      if (margin === 0) victory.lastChild.textContent = "Shared win";
      else {
        victory.firstChild.textContent = "Won by";
        victory.lastChild.textContent = finishTime(margin, true).slice(1);
      }
      victory = null;
    }
    const complete = rows.length === total;
    if (view !== 2)
      list.insertAdjacentHTML(
        "beforeend",
        rows
          .slice(printed)
          .filter((q) => !view || q.team === me.team)
          .map(row)
          .join(""),
      );
    printed = rows.length;
    get("[role=status]").textContent = complete
      ? `${total} finished`
      : `${printed} / ${total} finished`;
    download.disabled = !complete;
    if (complete) worker?.terminate();
  }
  tabs.forEach(
    (button, i) =>
      (button.onclick = () => {
        view = i;
        tabs.forEach((b, k) => b.setAttribute("aria-pressed", String(i === k)));
        list.replaceChildren();
        printed = 0;
        get("table").hidden = find.hidden = i === 2;
        get(".ride-report").hidden = i !== 2;
        scroll.setAttribute(
          "aria-label",
          ["Stage standings", "Team standings", "Your ride data"][i],
        );
        update();
        scroll.scrollTop = 0;
      }),
  );
  find.onclick = () => {
    const target = get("[aria-current]");
    scroll.scrollTop +=
      target.getBoundingClientRect().top -
      scroll.getBoundingClientRect().top -
      scroll.clientHeight / 2 +
      target.clientHeight / 2;
  };
  download.onclick = () => {
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", classificationCSV(rows)], {
        type: "text/csv;charset=utf-8",
      }),
    );
    const a = document.createElement("a");
    a.download = r.practiceStart
      ? "breakaway-sprint.csv"
      : "breakaway-stage-17.csv";
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  update();
  if (rows.length < total) {
    const saved = r.checkpoint();
    const count = rows.length;
    const fallback = () => {
      if (cancel) return;
      worker?.terminate();
      cancel = runOut(race(JSON.parse(saved)), count, update, 5);
    };
    try {
      worker = new Worker(new URL("../finish-worker.js", import.meta.url), {
        type: "module",
      });
      worker.onmessage = ({ data }) => (data ? update(data) : fallback());
      worker.onerror = (e) => {
        e.preventDefault();
        fallback();
      };
      worker.onmessageerror = fallback;
      // Clone the tables so the main thread can start another stage immediately.
      worker.postMessage({ saved, count, stage: finishStage });
    } catch {
      fallback();
    }
  }
  return () => {
    worker?.terminate();
    cancel?.();
    host.replaceChildren();
  };
}
