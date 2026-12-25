import { describe, expect, it } from 'vitest';
import { getCharts } from './charts';
import {
  beginSeason,
  createGame,
  getDeveloperView,
  getView,
  resolveShortfall,
  respondToHarvest,
} from './simulation';

describe('developer chart data', () => {
  it('uses the initial state and completed seasons for closing-state charts', () => {
    const game = createGame(42);
    const initial = getCharts(getDeveloperView(game), 'grain')[0];
    expect(initial?.series[0]?.points).toEqual([{ season: 0, value: 22 }]);
    beginSeason(game, game.policy);
    const charts = getCharts(getDeveloperView(game), 'grain');
    expect(charts[0]?.series[0]?.points).toEqual([
      { season: 0, value: 22 },
      { season: 1, value: game.grain },
    ]);
    expect(charts[0]?.series[1]?.points[1]?.value).toBe(game.kingdoms.upstream.grain);
    expect(charts[1]?.series[2]?.points[0]?.value).toBe(game.kingdoms.downstream.lastShortage);
    expect(JSON.stringify(getView(game))).not.toContain('measurements');
    const copy = getDeveloperView(game);
    const closing = copy.calculations[0]?.measurements.closing;
    expect(closing).toBeDefined();
    if (!closing) throw new Error('Expected completed season measurements.');
    closing.imperialGrain = 999;
    expect(getDeveloperView(game).calculations[0]?.measurements.closing?.imperialGrain).toBe(game.grain);
  });

  it('shows resolved water and harvests without inventing closing values or non-harvest points', () => {
    const game = createGame(8);
    game.policy.administration = 0;
    beginSeason(game, game.policy);
    const firstWater = game.kingdoms.downstream.waterHistory[0];
    let charts = getCharts(getDeveloperView(game), 'water');
    expect(charts[0]?.series[5]?.points).toEqual([{ season: 1, value: firstWater }]);
    expect(charts[1]?.series.every((series) => series.points.length === 0)).toBe(true);

    beginSeason(game, game.policy);
    expect(game.phase).toBe('harvest-relief');
    const recorded = getDeveloperView(game).calculations[1]?.measurements.harvest.upstream;
    charts = getCharts(getDeveloperView(game), 'water');
    expect(charts[1]?.series[0]?.points).toEqual([{ season: 2, value: recorded?.actual }]);
    expect(charts[1]?.series[3]?.points).toEqual([{ season: 2, value: recorded?.reported }]);
    expect(charts[2]?.series[0]?.points).toEqual([{ season: 2, value: recorded?.tax }]);
    expect(getCharts(getDeveloperView(game), 'grain')[0]?.series[0]?.points.map((point) => point.season))
      .toEqual([0, 1]);
    respondToHarvest(game, { upstream: 0, independent: 0, downstream: 0 });
    expect(getCharts(getDeveloperView(game), 'grain')[0]?.series[0]?.points.map((point) => point.season))
      .toEqual([0, 1, 2]);
  });

  it('charts paid funding and relief only after the shortfall is resolved', () => {
    const game = createGame(42);
    game.grain = 2;
    game.policy.maintenance = 0;
    game.policy.administration = 0;
    game.policy.army = 0;
    game.policy.relief.downstream = 4;
    beginSeason(game, game.policy);
    expect(game.phase).toBe('shortfall');
    expect(getCharts(getDeveloperView(game), 'canals')[1]?.series.every((series) => series.points.length === 0)).toBe(true);
    expect(getCharts(getDeveloperView(game), 'grain')[2]?.series[2]?.points).toEqual([]);
    resolveShortfall(game, { ...game.policy, priority: ['relief', 'canals', 'government'] });
    expect(getCharts(getDeveloperView(game), 'grain')[2]?.series[2]?.points).toEqual([{ season: 1, value: 2 }]);
    expect(getCharts(getDeveloperView(game), 'canals')[1]?.series[0]?.points).toEqual([{ season: 1, value: 0 }]);
  });

  it('tracks political scores and storage losses from actual measurements', () => {
    const game = createGame(42);
    beginSeason(game, game.policy);
    const developer = getDeveloperView(game);
    const losses = developer.calculations[0]?.measurements.losses;
    const closing = developer.calculations[0]?.measurements.closing;
    const grain = getCharts(developer, 'grain');
    const politics = getCharts(developer, 'politics');
    expect(grain[3]?.series[0]?.points[0]?.value).toBe(losses?.spoilage);
    expect(grain[3]?.series[1]?.points[0]?.value).toBe(losses?.theft);
    expect(grain[3]?.series[2]?.points[0]?.value).toBe(losses?.total);
    expect(getCharts(developer, 'canals')[1]?.series.map((series) => series.points[0]?.value))
      .toEqual([game.lastMaintenance, game.lastAdministration, game.lastArmy]);
    expect(politics[3]?.series[1]?.points[1]?.value).toBe(closing?.kingdoms.independent.alignment);
    expect(politics.every((chart) => chart.maximum === 100)).toBe(true);
  });
});
