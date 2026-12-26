import { describe, expect, it } from 'vitest';
import {
  beginSeason,
  createGame,
  fundSeason,
  getDeveloperView,
  getView,
  resolveShortfall,
  respondToHarvest,
} from './simulation';
import type { Amounts, Game, Report } from './simulation';

const noRelief: Amounts = { upstream: 0, independent: 0, downstream: 0 };
const text = (report: Report): string => typeof report === 'string' ? report : report.text;

function advance(game: Game): void {
  beginSeason(game, game.policy);
  if (game.phase === 'shortfall') fundSeason(game, game.policy.priority);
  if (game.phase === 'harvest-relief') respondToHarvest(game, noRelief);
}

describe('the seasonal simulation', () => {
  it('runs twelve seasons reproducibly with harvests every second season', () => {
    const first = createGame(42);
    const second = createGame(42);
    const harvests: number[] = [];
    for (let season = 1; season <= 12; season++) {
      for (const game of [first, second]) {
        beginSeason(game, game.policy);
        if (game.phase === 'shortfall') fundSeason(game, game.policy.priority);
        if (game.phase === 'harvest-relief') {
          if (game === first) harvests.push(season);
          respondToHarvest(game, noRelief);
        }
      }
      expect(getView(first)).toEqual(getView(second));
      expect(first.grain).toBeGreaterThanOrEqual(0);
    }
    expect(harvests).toEqual([2, 4, 6, 8, 10, 12]);
    expect(first.phase).toBe('finished');
    expect(() => advance(first)).toThrow('Finish the current decision');
  });

  it('keeps severe early water shortage consequential at the next harvest', () => {
    const steady = createGame(9);
    const drought = createGame(9);
    steady.policy.water = { upstream: 5, independent: 3, downstream: 2 };
    drought.policy.water = { upstream: 7, independent: 3, downstream: 0 };
    steady.policy.tax.downstream = 0;
    drought.policy.tax.downstream = 0;
    advance(steady);
    advance(drought);
    drought.policy.water = { upstream: 3, independent: 3, downstream: 4 };
    beginSeason(steady, steady.policy);
    beginSeason(drought, drought.policy);
    expect(steady.phase).toBe('harvest-relief');
    expect(drought.phase).toBe('harvest-relief');
    expect(drought.kingdoms.downstream.grain).toBeLessThan(steady.kingdoms.downstream.grain);
  });

  it('collects tax on a potentially false report without exposing the actual harvest', () => {
    const game = createGame(8);
    game.policy.administration = 0;
    advance(game);
    const grainBefore = game.kingdoms.upstream.grain;
    beginSeason(game, game.policy);
    const report = game.reports.map(text).find((item) => item.startsWith('Upstream: the king reports'));
    expect(report).toBeDefined();
    const match = report?.match(/harvest of ([\d.]+) and pays ([\d.]+)/);
    expect(match).not.toBeNull();
    const declared = Number(match?.[1]);
    const paid = Number(match?.[2]);
    const actual = Math.round((game.kingdoms.upstream.grain - grainBefore + paid) * 10) / 10;
    expect(paid).toBeCloseTo(Math.round(declared * 0.25 * 10) / 10);
    expect(actual).toBeGreaterThan(declared);
    expect(report).toContain('does not prove the report true or false');
    expect(JSON.stringify(getView(game))).not.toContain('"kingdoms"');
  });

  it('shows a single midpoint and retains the uncertain range for imperial estimates', () => {
    let nonCentered = false;
    for (let seed = 0; seed < 10; seed++) {
      const game = createGame(seed);
      advance(game);
      const report = game.reports.find((item) => text(item).includes('estimates imperial reserves'));
      expect(report && typeof report !== 'string').toBe(true);
      if (!report || typeof report === 'string') throw new Error('Expected an imperial estimate.');
      const range = report.estimates[0];
      if (!range) throw new Error('Expected an estimate range.');
      const { low, high, value } = range;
      expect(report.text).toContain(`at ${value} measures`);
      expect(value).toBe(Math.round((low + high) / 2 * 10) / 10);
      expect(game.grain).toBeGreaterThanOrEqual(low);
      expect(game.grain).toBeLessThanOrEqual(high);
      if (Math.abs((low + high) / 2 - game.grain) > 0.1) nonCentered = true;
    }
    expect(nonCentered).toBe(true);
  });

  it('keeps king-reported figures separate from imperial estimate ranges and preserves them in history', () => {
    const game = createGame(8);
    const initial = game.reports.find((item) => text(item).includes('estimates imperial reserves'));
    expect(initial).toEqual({
      text: expect.stringContaining('21.5 measures'),
      estimates: [{ label: 'Imperial reserves', value: 21.5, low: 18, high: 25, unit: 'measures' }],
    });
    advance(game);
    beginSeason(game, game.policy);
    const report = game.reports.find((item) => text(item).startsWith('Upstream: the king reports'));
    if (!report || typeof report === 'string') throw new Error('Expected harvest estimates.');
    expect(report.text).toMatch(/king reports a harvest of \d+(?:\.\d+)? and pays \d+(?:\.\d+)? grain/);
    expect(report.text).toContain('imperial harvest estimate');
    expect(report.text).toContain('Imperial officials estimate local stores');
    expect(report.estimates.map((item) => item.label)).toEqual(['Upstream harvest', 'Upstream local stores']);

    const postCommitment = game.reports.find((item) => text(item).includes('remains after the commitments'));
    expect(postCommitment).toBeDefined();
    const view = getView(game);
    const copy = view.reports.find((item) => text(item).startsWith('Upstream: the king reports'));
    if (!copy || typeof copy === 'string' || !copy.estimates[0]) throw new Error('Expected cloned estimates.');
    copy.estimates[0].low = 999;
    expect(report.estimates[0]?.low).not.toBe(999);
    respondToHarvest(game, noRelief);
    expect(getView(game).history[1]?.reports).toContainEqual(postCommitment);
    expect(getView(game).history[1]?.reports).toContainEqual(report);
  });

  it('allows additional relief after tax and reports but before food consumption', () => {
    const game = createGame(42);
    game.kingdoms.downstream.grain = 4;
    advance(game);
    expect(game.kingdoms.downstream.grain).toBe(0);
    beginSeason(game, game.policy);
    expect(game.phase).toBe('harvest-relief');
    const before = game.kingdoms.downstream.grain;
    respondToHarvest(game, { ...noRelief, downstream: 2 });
    expect(game.kingdoms.downstream.grain).toBeCloseTo(Math.max(0, before + 2 - 4));
    expect(game.reports.some((message) => text(message).includes('Additional relief: Downstream received 2'))).toBe(true);
  });

  it('retains completed seasonal reports for comparison', () => {
    const game = createGame(42);
    advance(game);
    expect(getView(game).history).toHaveLength(1);
    const firstReports = getView(game).history[0]?.reports;
    beginSeason(game, game.policy);
    expect(getView(game).history).toHaveLength(1);
    respondToHarvest(game, noRelief);
    expect(getView(game).history).toHaveLength(2);
    expect(getView(game).history[0]?.reports).toEqual(firstReports);
  });

  it('reports partial additional relief if the granary cannot meet the request', () => {
    const game = createGame(42);
    advance(game);
    beginSeason(game, game.policy);
    expect(game.phase).toBe('harvest-relief');
    game.grain = 1;
    respondToHarvest(game, { ...noRelief, downstream: 3 });
    expect(game.grain).toBe(0);
    expect(game.reports.some((message) => text(message).includes('Downstream received 1 of 3 requested'))).toBe(true);
  });

  it('makes routine maintenance affect canal condition', () => {
    const maintained = createGame(42);
    const neglected = createGame(42);
    maintained.policy.project = 'stabilize';
    neglected.policy.project = 'stabilize';
    neglected.policy.maintenance = 0;
    advance(maintained);
    advance(neglected);
    expect(maintained.canalCondition).toBeGreaterThan(neglected.canalCondition);
  });

  it('continues a newly started storage project without repeating its start order', () => {
    const game = createGame(42);
    game.grain = 100;
    game.policy.project = 'stabilize';
    advance(game);
    game.policy.project = 'start-storage';
    advance(game);
    expect(game.projects[1].status).toBe('active');
    expect(game.policy.project).toBe('work');
    advance(game);
    expect(game.projects[1].status).toBe('complete');
  });

  it('allows funding priorities to change when a shortfall is discovered', () => {
    const reliefFirst = createGame(42);
    const canalsFirst = createGame(42);
    for (const game of [reliefFirst, canalsFirst]) {
      game.grain = 2;
      game.policy.relief.downstream = 2;
      game.policy.maintenance = 0;
      game.policy.administration = 0;
      game.policy.army = 0;
      beginSeason(game, game.policy);
      expect(game.phase).toBe('shortfall');
    }
    fundSeason(reliefFirst, ['relief', 'canals', 'government']);
    fundSeason(canalsFirst, ['canals', 'relief', 'government']);
    expect(reliefFirst.canalCondition).toBeLessThan(canalsFirst.canalCondition);
    expect(reliefFirst.projects[0].status).toBe('damaged');
    expect(canalsFirst.projects[0].status).toBe('stable');
    expect(reliefFirst.reports.some((message) => text(message).includes('serious damage'))).toBe(true);
    expect(canalsFirst.reports.some((message) => text(message).includes('stabilized for 1 grain'))).toBe(true);
    expect(reliefFirst.grain).toBeGreaterThanOrEqual(0);
    expect(canalsFirst.grain).toBeGreaterThanOrEqual(0);
  });

  it('lets the emperor revise commitments after a funding shortfall', () => {
    const game = createGame(42);
    game.grain = 2;
    game.policy.administration = 0;
    game.policy.army = 0;
    game.policy.maintenance = 0;
    game.policy.relief.downstream = 2;
    beginSeason(game, game.policy);
    expect(game.phase).toBe('shortfall');
    resolveShortfall(game, { ...game.policy, relief: noRelief, project: 'stabilize' });
    expect(game.projects[0].status).toBe('stable');
    expect(game.policy.relief.downstream).toBe(0);
    expect(game.reports.some((message) => text(message).includes('stabilized for 1 grain'))).toBe(true);
  });

  it('records and exposes calculations without changing the game or normal player view', () => {
    const observed = createGame(42);
    const control = createGame(42);
    const initial = getDeveloperView(observed);
    expect(initial.current.imperialGrain).toBe(observed.grain);
    expect(initial.calculations).toEqual([]);
    initial.current.kingdoms.upstream.grain = 999;
    expect(observed.kingdoms.upstream.grain).not.toBe(999);

    advance(observed);
    advance(control);
    const developer = getDeveloperView(observed);
    const entries = developer.calculations[0]?.entries ?? [];
    expect(entries.some((entry) => entry.stage === 'Water')).toBe(true);
    expect(entries.some((entry) => entry.stage === 'Funding')).toBe(true);
    expect(entries.some((entry) => entry.stage === 'Food and beliefs')).toBe(true);
    expect(entries.some((entry) => entry.stage === 'Granary losses')).toBe(true);
    expect(entries.find((entry) => entry.stage === 'Closing state')?.detail)
      .toContain(`Imperial grain = ${observed.grain}`);
    expect(JSON.stringify(getView(observed))).not.toContain('Granary losses');
    getDeveloperView(observed);
    expect(observed.seed).toBe(control.seed);
    expect(getView(observed)).toEqual(getView(control));
  });

  it('keeps harvest calculations visible while awaiting relief and archives them afterward', () => {
    const game = createGame(8);
    game.policy.administration = 0;
    advance(game);
    beginSeason(game, game.policy);
    const pending = getDeveloperView(game);
    expect(pending.current.phase).toBe('harvest-relief');
    const entries = pending.calculations[1]?.entries ?? [];
    expect(entries.some((entry) => entry.stage === 'Harvest' && entry.detail.includes('upstream'))).toBe(true);
    expect(entries.some((entry) => entry.stage === 'Tax' && entry.detail.includes('underreported = true'))).toBe(true);
    expect(entries.some((entry) => entry.stage === 'Food and beliefs')).toBe(false);
    respondToHarvest(game, noRelief);
    expect(getDeveloperView(game).calculations[1]?.entries.some((entry) => entry.stage === 'Food and beliefs')).toBe(true);
    expect(getDeveloperView(game).calculations).toHaveLength(2);
  });

  it('records revised funding decisions and project consequences during shortfalls', () => {
    const game = createGame(42);
    game.grain = 2;
    game.policy.administration = 0;
    game.policy.army = 0;
    game.policy.maintenance = 0;
    game.policy.relief.downstream = 2;
    beginSeason(game, game.policy);
    expect(game.phase).toBe('shortfall');
    expect(getDeveloperView(game).calculations[0]?.entries.some(
      (entry) => entry.stage === 'Funding plan' && entry.detail.includes('shortfall = true'),
    )).toBe(true);
    resolveShortfall(game, { ...game.policy, relief: noRelief, project: 'stabilize' });
    const entries = getDeveloperView(game).calculations[0]?.entries ?? [];
    expect(entries.some((entry) => entry.detail.includes('Shortfall response: revised orders'))).toBe(true);
    expect(entries.some((entry) => entry.stage === 'Canal project' && entry.detail.includes('"status":"stable"'))).toBe(true);
  });

  it('keeps abandoned work damaged until it is funded and stabilized', () => {
    const game = createGame(42);
    game.grain = 0;
    game.policy.administration = 0;
    game.policy.army = 0;
    game.policy.maintenance = 0;
    advance(game);
    expect(game.projects[0].status).toBe('damaged');
    const condition = game.canalCondition;
    game.policy.project = 'leave';
    advance(game);
    expect(game.projects[0].status).toBe('damaged');
    expect(game.canalCondition).toBeLessThan(condition);
    game.grain = 1;
    game.policy.project = 'stabilize';
    advance(game);
    expect(game.projects[0].status).toBe('stable');
  });

  it('treats coordinated public protests as a tendency, not evidence of an alliance', () => {
    const game = createGame(42);
    game.kingdoms.independent.alignment = 70;
    game.policy.water = { upstream: 3, independent: 3, downstream: 4 };
    advance(game);
    expect(game.lastProtests).toContain('Upstream');
    expect(game.lastProtests).toContain('Independent');
    expect(game.reports.some((message) => text(message).includes('do not prove an alliance'))).toBe(true);
  });

  it('lets the independent king interpret public protests and fear strong forces', () => {
    const quiet = createGame(42);
    const protested = createGame(42);
    const intimidating = createGame(42);
    protested.lastProtests = ['Downstream'];
    intimidating.policy.army = 4;
    advance(quiet);
    advance(protested);
    advance(intimidating);
    expect(protested.kingdoms.independent.perceivedAbility)
      .toBeLessThan(quiet.kingdoms.independent.perceivedAbility);
    expect(intimidating.kingdoms.independent.perceivedAbility)
      .toBeGreaterThan(quiet.kingdoms.independent.perceivedAbility);
    expect(intimidating.kingdoms.independent.trust).toBeLessThan(quiet.kingdoms.independent.trust);
  });

  it('rejects invalid policies before advancing the season', () => {
    const game = createGame();
    const invalid = structuredClone(game.policy);
    invalid.water.upstream = 9;
    expect(() => beginSeason(game, invalid)).toThrow('must add up to exactly 10');
    expect(game.season).toBe(1);
    expect(game.phase).toBe('policy');
    expect(game.kingdoms.upstream.waterHistory).toEqual([]);
  });
});
