// Shared race and forecast units. All durations are in simulated seconds.
const threshold = 1 / 6;
const foodRate = (watts) => watts / 1020000;
const waterRate = (watts) => 0.00014 + watts * 0.0000005;

// Keep the inventory total inclusive of committed doses, but apply only
// the available portion to power. Additional doses share the uptake rate.
const waterUptake = 0.45 / 180;
const foodUptake = 0.45 / 360;
const available = (total, pending) => Math.max(0, total - (pending || 0));
export const availableWater = (r) => available(r.water, r.pendingWater);
export const availableFood = (r) => available(r.food, r.pendingFood);

export function intake(r, motion, amount, queueTime = 0) {
  const drink = motion.drink;
  const kind = drink ? "water" : "food";
  const pending = drink ? "pendingWater" : "pendingFood";
  const delay = drink ? "waterDelay" : "foodDelay";
  const dose = Math.min(1 - r[kind], amount);
  if (!r[pending]) {
    const reach = motion.delay || 0;
    r[delay] = queueTime + reach + 0.47 * (motion.duration - reach);
  }
  r[pending] = (r[pending] || 0) + dose;
  r[kind] += dose;
}

export function nutritionFactor(r) {
  const level = Math.min(availableFood(r), availableWater(r));
  return level >= threshold ? 1 : 0.57 + 0.43 * (level * 6);
}
export function consume(r, watts, dt, factor = nutritionFactor(r)) {
  const stats = r.stats;
  deplete(r, watts, dt, factor, stats);
  const prev = stats.recentPower ?? watts;
  stats.recentPower = prev + (watts - prev) * (1 - Math.exp(-dt / 60));
}
function remaining(level, rate) {
  if (level <= threshold) return 0;
  return rate > 0 ? (level - threshold) / rate : Infinity;
}
export function forecast(r, out = {}) {
  const watts = r.stats.recentPower ?? r.p.watts ?? r.power;
  const { water, food, pendingWater = 0, pendingFood = 0 } = r;
  out.watts = watts;
  out.pendingWater = pendingWater;
  out.pendingFood = pendingFood;
  out.waterLevel = available(water, pendingWater);
  out.foodLevel = available(food, pendingFood);
  out.water = out.waterLevel <= threshold ? 0 : remaining(water, waterRate(watts));
  out.food = out.foodLevel <= threshold ? 0 : remaining(food, foodRate(watts));
  return out;
}
export function supplyAdvice(r, drink, { supply, mission } = r.support()) {
  const kind = drink ? "Water" : "Fuel";
  if (mission) return kind + " · delivery pending";
  if (!supply) return kind + " · no deliveries left";
  const teammate = r.teammates.some((q) => !q.finish && q.reserve > 0.08);
  return kind + (teammate ? " · request supplies" : " · no helper available");
}
export function nutritionCue(r, team, t) {
  if (r.p.finish || r.p.feed) return "";
  t ??= forecast(r);
  const thirsty = !t.pendingWater && (t.waterLevel < 0.24 || t.water <= 240);
  const hungry = !t.pendingFood && (t.foodLevel < 0.24 || t.food <= 240);
  if (thirsty && r.bottles && (!hungry || !r.gels || t.water <= t.food))
    return "Drink now";
  if (hungry && r.gels) return "Eat a gel";
  const water = !t.pendingWater && !r.bottles && (thirsty || t.water < 600);
  const fuel = !t.pendingFood && !r.gels && (hungry || t.food < 600);
  if (!water && !fuel) {
    if (
      (t.pendingWater || t.pendingFood) &&
      Math.min(t.waterLevel, t.foodLevel) < threshold
    )
      return "Power limited · absorbing";
    return "";
  }
  return supplyAdvice(r, water && (!fuel || t.water <= t.food), team);
}
function estimate(t) {
  if (t <= 0) return "Power limited";
  if (!Number.isFinite(t) || t >= 7200) return "2 h+";
  return t < 60 ? "&lt;1 min" : Math.floor(t / 60) + " min";
}
export function nutritionPanel(r) {
  const t = forecast(r);
  function row(name, value, time, count, item, pending) {
    const pct = Math.round(value * 100);
    const total = Math.min(100, Math.round(100 * (value + (pending || 0))));
    return `<div class="stores${time < 600 ? " low" : ""}"><b>${name} ${pct}%</b><span>${count} ${item}${count === 1 ? "" : "s"}</span><strong>${estimate(time)}</strong><i style="--remaining:${pct}%;--committed:${total}%"></i></div>`;
  }
  const progress = [];
  function uptake(name, pending, delay, rate) {
    if (!pending) return;
    const seconds = Math.ceil(delay + pending / rate);
    const duration =
      Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    progress.push(name + " " + duration);
  }
  uptake("Water", t.pendingWater, r.waterDelay, waterUptake);
  uptake("Fuel", t.pendingFood, r.foodDelay, foodUptake);
  return `<section class="nutrition"><h3>On board <span>Time to power loss</span></h3>
    ${row("Water", t.waterLevel, t.water, r.bottles, "bottle", t.pendingWater)}
    ${row("Fuel", t.foodLevel, t.food, r.gels, "gel", t.pendingFood)}
    ${progress.length ? '<small class="uptake">Absorption left · ' + progress.join(" · ") + "</small>" : ""}
    <small>At ${Math.round(t.watts)} W without another drink or gel</small></section>`;
}

// Share the player's units without computing 175 HUD forecasts per tick.
function deplete(r, watts, dt, factor, stats) {
  // Count the restriction that applied before this step absorbed any dose.
  if (watts > 0 && factor < 1) stats.limited += dt;
  if (r.pendingWater) {
    r.pendingWater = Math.max(
      0,
      r.pendingWater - Math.max(0, dt - r.waterDelay) * waterUptake,
    );
    r.waterDelay = Math.max(0, r.waterDelay - dt);
  }
  if (r.pendingFood) {
    r.pendingFood = Math.max(
      0,
      r.pendingFood - Math.max(0, dt - r.foodDelay) * foodUptake,
    );
    r.foodDelay = Math.max(0, r.foodDelay - dt);
  }
  r.food = Math.max(0, r.food - dt * foodRate(watts));
  r.water = Math.max(0, r.water - dt * waterRate(watts));
}

export function fieldStores(id) {
  return {
    food: 1,
    water: 1,
    pendingFood: 0,
    pendingWater: 0,
    foodDelay: 0,
    waterDelay: 0,
    sips: 8,
    gels: 3,
    services: 4,
    check: id % 11,
    drinks: 0,
    eaten: 0,
    limited: 0,
  };
}
export function fieldConsumption(r, dt, factor = nutritionFactor(r.stores)) {
  const stores = r.stores;
  deplete(stores, r.watts, dt, factor, stores);
  if (r.feed && (r.feed.elapsed += dt) >= r.feed.duration) r.feed = null;
}

// One bidon supplies four small drinks. Team service for the computer field
// is abstracted. Never debit the player's four on-road deliveries.
export function fieldFeed(r, time, grade, busy, bendAt, gradeAt, group, index) {
  const a = r.stores;
  a.check = time + 2 + (r.id % 13) * 0.17;
  if (
    r.feed ||
    busy ||
    r.finish ||
    r.s < 350 ||
    r.s >= 63800 ||
    r.v < 2 ||
    r.v > 12.5 ||
    grade < -0.012 ||
    r.tuck ||
    r.stand ||
    r.posture ||
    r.sprintGrip ||
    r.passId >= 0 ||
    r.attacking ||
    r.chasing ||
    r.bridging ||
    Math.abs(r.crossSpeed) > 0.22 ||
    r.watts > 395
  )
    return;
  const urge = Math.min(a.water, a.food) < 0.3;
  if (!urge && (r.pulling || r.watts > 365)) return;
  // Different thresholds keep neighbours with similar workloads out of sync.
  const thirsty = a.water < 0.69 + ((r.id * 37) % 101) * 0.0017;
  const hungry = a.food < 0.405 + ((r.id * 53) % 97) * 0.0015;
  if (!thirsty && !hungry) return;
  if (group && !elbowRoom(group, index)) return;
  // Look beyond the return of the hand to the bars. Check the actual
  // centreline so slow uphill bends remain available when lateral load is low.
  const speed = r.v + 1.2;
  for (let d = 0; d <= speed * 5 + 5; d += 5) {
    if (
      Math.abs(bendAt(r.s + d)) * speed * speed > 1.35 ||
      gradeAt(r.s + d) < -0.021
    )
      return;
  }
  if (a.services && ((!a.sips && thirsty) || (!a.gels && hungry))) {
    a.services--;
    a.sips = 8;
    a.gels = 3;
  }
  const drink =
    thirsty && a.sips > 0 && (!hungry || !a.gels || a.water <= a.food);
  if (!drink && (!hungry || !a.gels)) return;
  let slot;
  if (drink) {
    a.sips--;
    a.drinks++;
    slot = 1;
  } else {
    slot = --a.gels;
    a.eaten++;
  }
  r.feed = {
    drink,
    slot,
    elapsed: 0,
    duration: drink ? 4.1 : 3.15,
    delay: r.tops && r.tops < 0.5 ? r.tops / 3.2 : 0,
  };
  intake(a, r.feed, drink ? 0.45 / 4 : 0.45);
  a.check = time + 25 + ((r.id * 11) % 21);
}

// Riders are ordered by previous position until the end of the tick.
// Keep the right forearm clear of a neighbouring shoulder or handlebar.
// A rider closing from behind needs clearance during the reach as well.
export function elbowRoom(group, index) {
  const r = group[index];
  for (let side = -1; side <= 1; side += 2) {
    for (let j = index + side; j >= 0 && j < group.length; j += side) {
      const q = group[j],
        gap = q.previous - r.previous;
      if (Math.abs(gap) > 4) break;
      const dx = q.x - r.x;
      if (dx <= 0 || dx > 1.03) continue;
      const end = gap + (q.v - r.v) * 1.2;
      if (Math.min(gap, end) < 1.45 && Math.max(gap, end) > -1.45) return false;
    }
  }
  return true;
}
