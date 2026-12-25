export const KINGDOMS = ['upstream', 'independent', 'downstream'] as const;
export type KingdomId = (typeof KINGDOMS)[number];
export type Amounts = Record<KingdomId, number>;
export type FundingCategory = 'relief' | 'canals' | 'government';
export type ProjectOrder = 'work' | 'stabilize' | 'leave' | 'start-storage';
export type Phase = 'policy' | 'shortfall' | 'harvest-relief' | 'finished';

export interface Policy {
  water: Amounts;
  tax: Amounts;
  relief: Amounts;
  maintenance: number;
  administration: number;
  army: number;
  project: ProjectOrder;
  priority: FundingCategory[];
}

export type FundingOrders = Pick<Policy,
  'relief' | 'maintenance' | 'administration' | 'army' | 'project' | 'priority'>;

interface Kingdom {
  name: string;
  grain: number;
  food: number;
  waterHistory: number[];
  trust: number;
  perceivedAbility: number;
  perceivedWill: number;
  alignment: number;
  lastShortage: number;
}

interface Project {
  name: string;
  status: 'active' | 'damaged' | 'stable' | 'complete' | 'available';
  progress: number;
}

interface PendingSeason {
  messages: string[];
  planned: Record<FundingCategory, number>;
}

export interface Game {
  season: number;
  phase: Phase;
  seed: number;
  grain: number;
  canalCondition: number;
  kingdoms: Record<KingdomId, Kingdom>;
  projects: [Project, Project];
  policy: Policy;
  lastAdministration: number;
  lastArmy: number;
  lastMaintenance: number;
  lastProtests: string[];
  reports: string[];
  history: { season: number; reports: string[] }[];
  pending: PendingSeason | null;
}

export interface GameView {
  season: number;
  phase: Phase;
  policy: Policy;
  reports: string[];
  history: { season: number; reports: string[] }[];
  projects: { name: string; status: string; progress: number }[];
  planned: Record<FundingCategory, number> | null;
}

export const NAMES: Record<KingdomId, string> = {
  upstream: 'Upstream',
  independent: 'Independent',
  downstream: 'Downstream',
};

const CATEGORIES: FundingCategory[] = ['relief', 'canals', 'government'];
const round = (value: number): number => Math.round(value * 10) / 10;
const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));
const sum = (values: number[]): number => round(values.reduce((a, b) => a + b, 0));

function random(game: Game): number {
  game.seed = (Math.imul(game.seed, 1664525) + 1013904223) >>> 0;
  return game.seed / 0x100000000;
}

function estimate(game: Game, value: number, margin: number, maximum = Infinity): string {
  const below = 2 * margin * random(game);
  const low = Math.floor(Math.max(0, value - below) * 10) / 10;
  const high = Math.min(maximum, Math.ceil((value + 2 * margin - below) * 10) / 10);
  return `${low}-${high}`;
}

function defaultPolicy(): Policy {
  return {
    water: { upstream: 4, independent: 3, downstream: 3 },
    tax: { upstream: 25, independent: 25, downstream: 25 },
    relief: { upstream: 0, independent: 0, downstream: 0 },
    maintenance: 2,
    administration: 2,
    army: 1,
    project: 'work',
    priority: ['relief', 'canals', 'government'],
  };
}

export function createGame(seed = 42): Game {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
    throw new Error('The seed must be a whole number between 0 and 4294967295.');
  }
  return {
    season: 1,
    phase: 'policy',
    seed,
    grain: 22,
    canalCondition: 65,
    kingdoms: {
      upstream: {
        name: 'Upstream', grain: 12, food: 5, waterHistory: [],
        trust: 45, perceivedAbility: 60, perceivedWill: 50, alignment: 100, lastShortage: 0,
      },
      independent: {
        name: 'Independent', grain: 11, food: 4, waterHistory: [],
        trust: 55, perceivedAbility: 55, perceivedWill: 50, alignment: 45, lastShortage: 0,
      },
      downstream: {
        name: 'Downstream', grain: 10, food: 4, waterHistory: [],
        trust: 60, perceivedAbility: 60, perceivedWill: 55, alignment: 25, lastShortage: 0,
      },
    },
    projects: [
      { name: 'Downstream channel repair', status: 'active', progress: 0 },
      { name: 'Upstream storage basin', status: 'available', progress: 0 },
    ],
    policy: defaultPolicy(),
    lastAdministration: 2,
    lastArmy: 1,
    lastMaintenance: 2,
    lastProtests: [],
    reports: [
      'The canal minister reports that the downstream channel repair is already underway.',
      'The granary overseer estimates imperial reserves at 18-25 measures. This is an estimate, not a count.',
      'The first harvest is in season 2. People need food every season.',
    ],
    history: [],
    pending: null,
  };
}

export function getView(game: Game): GameView {
  return {
    season: game.season,
    phase: game.phase,
    policy: structuredClone(game.policy),
    reports: [...game.reports],
    history: game.history.map((entry) => ({ season: entry.season, reports: [...entry.reports] })),
    projects: game.projects.map(({ name, status, progress }) => ({ name, status, progress })),
    planned: game.pending ? { ...game.pending.planned } : null,
  };
}

function validatePolicy(game: Game, policy: Policy): void {
  for (const id of KINGDOMS) {
    for (const [label, value, max] of [
      ['Water', policy.water[id], 10],
      ['Tax', policy.tax[id], 50],
      ['Relief', policy.relief[id], 10],
    ] as const) {
      if (!Number.isFinite(value) || value < 0 || value > max || value * 10 % 1 !== 0) {
        throw new Error(`${label} for ${NAMES[id]} must be between 0 and ${max}, in tenths.`);
      }
    }
  }
  if (sum(KINGDOMS.map((id) => policy.water[id])) !== 10) {
    throw new Error('Water allocations must add up to exactly 10 units.');
  }
  for (const [label, value] of [
    ['Maintenance', policy.maintenance],
    ['Administration', policy.administration],
    ['Army', policy.army],
  ] as const) {
    if (!Number.isInteger(value) || value < 0 || value > 5) {
      throw new Error(`${label} must be a whole number from 0 to 5.`);
    }
  }
  if (policy.priority.length !== 3 || new Set(policy.priority).size !== 3 ||
      policy.priority.some((category) => !CATEGORIES.includes(category))) {
    throw new Error('Choose each funding priority exactly once.');
  }
  if (!['work', 'stabilize', 'leave', 'start-storage'].includes(policy.project)) {
    throw new Error('Choose a valid project order.');
  }
  if (policy.project === 'start-storage' &&
      (game.projects[0].status === 'active' || game.projects[0].status === 'damaged' ||
        game.projects[1].status !== 'available')) {
    throw new Error('Stabilize or complete the channel before starting the storage basin.');
  }
}

function currentProject(game: Game): Project | undefined {
  return game.projects.find((item) => item.status === 'active') ??
    game.projects.find((item) => item.status === 'damaged') ??
    game.projects.find((item) => item.status === 'stable');
}

function projectCost(game: Game, order: ProjectOrder): number {
  if (order === 'start-storage') return 3;
  const project = currentProject(game);
  if (!project) return 0;
  if (order === 'work') return 3;
  if (order === 'stabilize' && (project.status === 'active' || project.status === 'damaged')) return 1;
  return 0;
}

function take(game: Game, requested: number): number {
  const paid = round(Math.min(game.grain, requested));
  game.grain = round(game.grain - paid);
  return paid;
}

function calculateHarvest(game: Game, id: KingdomId): number {
  const history = game.kingdoms[id].waterHistory;
  if (history.length !== 2) throw new Error('A harvest requires two growing seasons.');
  const average = sum(history) / 2;
  const damage = Math.min(...history) < 1 ? 0.6 : 1;
  return round(Math.max(0, average * 3 * damage + (random(game) - 0.5)));
}

function prepareHarvest(game: Game, messages: string[]): void {
  for (const id of KINGDOMS) {
    const kingdom = game.kingdoms[id];
    const harvest = calculateHarvest(game, id);
    kingdom.waterHistory = [];
    kingdom.grain = round(kingdom.grain + harvest);
    const pressure = kingdom.lastShortage > 0 ? 0.2 : 0;
    const concealment = id === 'upstream' ? 0.22 :
      id === 'independent' ? 0.1 + (kingdom.alignment >= 50 ? 0.1 : 0) : 0.05;
    const evade = random(game) < clamp(concealment + pressure - game.lastAdministration * 0.025, 0, 0.8);
    const reported = evade ? round(harvest * 0.7) : harvest;
    const tax = round(reported * game.policy.tax[id] / 100);
    if (tax > kingdom.grain) throw new Error('A reported harvest cannot be paid from available grain.');
    kingdom.grain = round(kingdom.grain - tax);
    game.grain = round(game.grain + tax);
    const margin = Math.max(0.7, 2.5 - game.lastAdministration * 0.4);
    messages.push(
      `${kingdom.name}: the king reports a harvest of ${reported} and pays ${tax} grain. ` +
      `The imperial estimate is ${estimate(game, harvest, margin)}; it does not prove the report true or false. ` +
      `Local stores after tax and before standing relief are estimated at ${estimate(game, kingdom.grain, 2)} grain; ` +
      `the reported food requirement is ${kingdom.food}.`,
    );
  }
}

export function beginSeason(game: Game, policy: Policy): void {
  if (game.phase !== 'policy') throw new Error('Finish the current decision before starting another season.');
  validatePolicy(game, policy);
  game.policy = structuredClone(policy);
  const messages = [`Season ${game.season}: water is allocated under the current policy.`];

  const stealing = random(game) < clamp(0.32 - game.lastAdministration * 0.04, 0.05, 0.4);
  const diversion = stealing ? Math.min(0.6, policy.water.downstream) : 0;
  const water: Amounts = {
    upstream: round(policy.water.upstream + diversion + (game.projects[1].status === 'complete' ? 0.3 : 0)),
    independent: policy.water.independent,
    downstream: round((policy.water.downstream - diversion) * (0.7 + game.canalCondition * 0.003)),
  };
  for (const id of KINGDOMS) game.kingdoms[id].waterHistory.push(water[id]);
  messages.push(
    `The canal minister estimates downstream water reaching the fields at ${estimate(game, water.downstream, 0.8)} units. ` +
    'Losses or diversion may explain a shortfall; the report does not establish a cause.',
  );
  if (game.season % 2 === 0) prepareHarvest(game, messages);

  const planned = {
    relief: sum(KINGDOMS.map((id) => policy.relief[id])),
    canals: projectCost(game, policy.project) + policy.maintenance,
    government: policy.administration + policy.army,
  };
  game.pending = { messages, planned };
  if (sum(Object.values(planned)) > game.grain) {
    game.phase = 'shortfall';
    game.reports = [
      ...messages,
      'The granary overseer reports that planned commitments cannot all be funded. Choose the order in which to pay them.',
    ];
    return;
  }
  fundSeason(game, policy.priority);
}

function fundProject(game: Game, messages: string[]): void {
  const order = game.policy.project;
  let project = currentProject(game);
  if (order === 'start-storage') project = game.projects[1];
  if (!project) {
    messages.push('There is no active canal project to fund.');
    return;
  }
  if (order === 'leave') {
    if (project.status === 'active') {
      game.canalCondition = clamp(game.canalCondition - 20, 0, 100);
      project.status = 'damaged';
      messages.push(`${project.name} was left exposed; the canal minister reports serious damage.`);
    } else if (project.status === 'damaged') {
      messages.push(`${project.name} remains damaged and continues to deteriorate.`);
    } else {
      messages.push(`${project.name} remains stabilized but unfinished.`);
    }
    return;
  }
  if (order === 'stabilize') {
    if (project.status === 'stable') {
      messages.push(`${project.name} remains stabilized but unfinished.`);
    } else if (game.grain >= 1) {
      take(game, 1);
      project.status = 'stable';
      messages.push(`${project.name} was stabilized for 1 grain; it remains unfinished.`);
    } else {
      if (project.status === 'active') game.canalCondition = clamp(game.canalCondition - 20, 0, 100);
      project.status = 'damaged';
      messages.push(`${project.name} could not be stabilized and the canal suffered serious damage.`);
    }
    return;
  }
  if (game.grain < 3) {
    if ((project.status === 'active' || project.status === 'damaged') && game.grain >= 1) {
      take(game, 1);
      project.status = 'stable';
      messages.push(`${project.name} could not be continued, but was stabilized for 1 grain.`);
    } else if (project.status === 'active') {
      game.canalCondition = clamp(game.canalCondition - 20, 0, 100);
      project.status = 'damaged';
      messages.push(`${project.name} could not be stabilized and the canal suffered serious damage.`);
    } else if (project.status === 'damaged') {
      messages.push(`${project.name} remains damaged; no grain was available to stabilize it.`);
    } else {
      messages.push(`${project.name} could not be started or resumed; no grain was spent on it.`);
    }
    return;
  }
  take(game, 3);
  project.status = 'active';
  if (order === 'start-storage') game.policy.project = 'work';
  project.progress += 1;
  if (project.progress >= 2) {
    project.status = 'complete';
    game.policy.project = 'leave';
    if (project === game.projects[0]) game.canalCondition = clamp(game.canalCondition + 30, 0, 100);
    messages.push(`${project.name} is complete. Its benefits begin next season; choose another project order when ready.`);
  } else {
    messages.push(`${project.name} is progressing; 3 grain was spent.`);
  }
}

function fundRelief(game: Game, relief: Amounts, messages: string[], label: string): void {
  for (const id of KINGDOMS) {
    const requested = relief[id];
    if (requested === 0) continue;
    const paid = take(game, requested);
    game.kingdoms[id].grain = round(game.kingdoms[id].grain + paid);
    if (paid > 0) game.kingdoms[id].trust = clamp(game.kingdoms[id].trust + Math.min(3, paid), 0, 100);
    messages.push(`${label}: ${NAMES[id]} received ${paid} of ${requested} requested grain.`);
  }
}

export function fundSeason(game: Game, priority: FundingCategory[]): void {
  if (!game.pending || (game.phase !== 'policy' && game.phase !== 'shortfall')) {
    throw new Error('There is no season awaiting funding.');
  }
  if (priority.length !== 3 || new Set(priority).size !== 3 ||
      priority.some((category) => !CATEGORIES.includes(category))) {
    throw new Error('Choose each funding priority exactly once.');
  }
  game.policy.priority = [...priority];
  const messages = game.pending.messages;
  for (const category of priority) {
    if (category === 'relief') fundRelief(game, game.policy.relief, messages, 'Standing relief');
    if (category === 'canals') {
      fundProject(game, messages);
      game.lastMaintenance = take(game, game.policy.maintenance);
      messages.push(`Routine canal maintenance received ${game.lastMaintenance}/${game.policy.maintenance} grain.`);
    }
    if (category === 'government') {
      game.lastAdministration = take(game, game.policy.administration);
      game.lastArmy = take(game, game.policy.army);
      messages.push(
        `Government funding: administration ${game.lastAdministration}/${game.policy.administration}, ` +
        `army ${game.lastArmy}/${game.policy.army}.`,
      );
    }
  }
  if (game.season % 2 === 0) {
    game.phase = 'harvest-relief';
    game.reports = [
      ...messages,
      `The overseer estimates that ${estimate(game, game.grain, 2.5)} grain remains after the commitments above.`,
      'Harvest reports have arrived. Additional relief may be sent before people eat.',
    ];
  } else {
    finishSeason(game);
  }
}

export function resolveShortfall(game: Game, orders: FundingOrders): void {
  if (game.phase !== 'shortfall' || !game.pending) {
    throw new Error('There is no funding shortfall awaiting a decision.');
  }
  const updated: Policy = {
    ...game.policy,
    relief: orders.relief,
    maintenance: orders.maintenance,
    administration: orders.administration,
    army: orders.army,
    project: orders.project,
    priority: orders.priority,
  };
  validatePolicy(game, updated);
  game.policy = structuredClone(updated);
  game.pending.planned = {
    relief: sum(KINGDOMS.map((id) => updated.relief[id])),
    canals: projectCost(game, updated.project) + updated.maintenance,
    government: updated.administration + updated.army,
  };
  fundSeason(game, updated.priority);
}

export function respondToHarvest(game: Game, relief: Amounts): void {
  if (game.phase !== 'harvest-relief' || !game.pending) {
    throw new Error('There is no harvest awaiting a relief decision.');
  }
  for (const id of KINGDOMS) {
    if (!Number.isFinite(relief[id]) || relief[id] < 0 || relief[id] > 10 || relief[id] * 10 % 1 !== 0) {
      throw new Error(`Additional relief for ${NAMES[id]} must be between 0 and 10, in tenths.`);
    }
  }
  fundRelief(game, relief, game.pending.messages, 'Additional relief');
  finishSeason(game);
}

function finishSeason(game: Game): void {
  if (!game.pending) throw new Error('There is no season to finish.');
  const messages = game.pending.messages;
  for (const id of KINGDOMS) {
    const kingdom = game.kingdoms[id];
    const eaten = Math.min(kingdom.food, kingdom.grain);
    kingdom.grain = round(kingdom.grain - eaten);
    kingdom.lastShortage = round(kingdom.food - eaten);
    if (kingdom.lastShortage > 0) {
      kingdom.trust = clamp(kingdom.trust - 5, 0, 100);
      messages.push(`${kingdom.name}: reports indicate food shortages; the scale is uncertain.`);
    } else {
      messages.push(`${kingdom.name}: no food shortage was reported this season.`);
    }
    kingdom.perceivedAbility = clamp(kingdom.perceivedAbility + (game.lastArmy >= 2 ? 2 : -1), 0, 100);
    kingdom.perceivedWill = clamp(kingdom.perceivedWill + (game.lastAdministration >= 2 ? 1 : -1), 0, 100);
  }

  const independent = game.kingdoms.independent;
  if (game.lastProtests.includes('Downstream') && game.policy.water.downstream >= 3) {
    independent.perceivedAbility = clamp(independent.perceivedAbility - 2, 0, 100);
  }
  if (game.lastArmy >= 4) independent.trust = clamp(independent.trust - 2, 0, 100);
  const confidence = (independent.perceivedAbility + independent.perceivedWill + independent.trust) / 3;
  independent.alignment = clamp(independent.alignment + (confidence < 55 ? 3 : -2), 0, 100);
  const protests: string[] = [];
  if (game.policy.water.upstream < 4 || game.policy.tax.upstream >= 35) protests.push('Upstream');
  if (independent.alignment >= 50 && protests.includes('Upstream')) protests.push('Independent');
  else if (game.policy.tax.independent >= 35) protests.push('Independent');
  if (game.policy.water.downstream < 3 || game.kingdoms.downstream.lastShortage > 0) protests.push('Downstream');
  game.lastProtests = protests;
  messages.push(
    protests.length
      ? `Public protests this season: ${protests.join(', ')}. Shared protests may signal influence, but do not prove an alliance.`
      : 'No king publicly protested this season. Silence does not establish their intentions.',
  );
  const spoilage = game.grain * (0.02 + random(game) * 0.03);
  const theft = random(game) < 0.35 ? game.grain * random(game) * 0.02 : 0;
  const loss = round(spoilage + theft);
  game.grain = round(game.grain - loss);
  const exposedDamage = game.projects.some((project) => project.status === 'damaged') ? 5 : 0;
  game.canalCondition = clamp(game.canalCondition - 2 + game.lastMaintenance - exposedDamage, 0, 100);
  messages.push(
    `The granary overseer estimates imperial reserves at ${estimate(game, game.grain, 2.5)} measures. ` +
    'This estimate includes unknown losses from spoilage and possible theft.',
  );
  messages.push(`The canal minister estimates channel condition at ${estimate(game, game.canalCondition, 10, 100)} out of 100.`);
  game.pending = null;
  game.reports = [...messages];
  if (game.season === 12) {
    game.reports.push('The 12-season experiment is complete. Political victory and defeat are not implemented yet.');
  }
  game.history.push({ season: game.season, reports: [...game.reports] });
  if (game.season === 12) {
    game.phase = 'finished';
  } else {
    game.season += 1;
    game.phase = 'policy';
  }
}
