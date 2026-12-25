import { KINGDOMS, NAMES } from './simulation';
import type { getDeveloperView, KingdomId, StateMeasurements } from './simulation';

type DeveloperView = ReturnType<typeof getDeveloperView>;
type StatePoint = { season: number; state: StateMeasurements };
export type ChartGroup = 'grain' | 'water' | 'canals' | 'politics';

export const CHART_GROUPS: { id: ChartGroup; label: string }[] = [
  { id: 'grain', label: 'Grain and food' },
  { id: 'water', label: 'Water and harvests' },
  { id: 'canals', label: 'Canals and spending' },
  { id: 'politics', label: 'Political perceptions' },
];

export interface ChartPoint {
  season: number;
  value: number;
}

export interface ChartSeries {
  label: string;
  color: string;
  dashed?: boolean;
  points: ChartPoint[];
}

export interface ChartData {
  title: string;
  description: string;
  unit: string;
  series: ChartSeries[];
  maximum?: number;
}

const COLORS: Record<KingdomId, string> = {
  upstream: '#a43e2d',
  independent: '#315b9a',
  downstream: '#287259',
};
const IMPERIAL_COLOR = '#68408f';
const SVG_NS = 'http://www.w3.org/2000/svg';

function states(view: DeveloperView): StatePoint[] {
  const initial = view.calculations[0]?.measurements.opening ?? view.current;
  return [
    { season: 0, state: initial },
    ...view.calculations.flatMap(({ season, measurements }) =>
      measurements.closing ? [{ season, state: measurements.closing }] : [],
    ),
  ];
}

function kingdomSeries(
  label: (id: KingdomId) => string,
  points: (id: KingdomId) => ChartPoint[],
  dashed = false,
): ChartSeries[] {
  return KINGDOMS.map((id) => ({
    label: label(id),
    color: COLORS[id],
    dashed,
    points: points(id),
  }));
}

function kingdomStateSeries(
  points: StatePoint[],
  field: keyof StateMeasurements['kingdoms'][KingdomId],
): ChartSeries[] {
  return kingdomSeries(
    (id) => NAMES[id],
    (id) => points.map(({ season, state }) => ({ season, value: state.kingdoms[id][field] })),
  );
}

export function getCharts(view: DeveloperView, group: ChartGroup): ChartData[] {
  const history = view.calculations;
  const statePoints = states(view);
  const completed = statePoints.filter(({ season }) => season !== 0);

  if (group === 'grain') {
    return [
      {
        title: 'Grain reserves',
        description: 'True stores at the start of the game and after each completed season.',
        unit: 'grain',
        series: [
          { label: 'Imperial', color: IMPERIAL_COLOR, points: statePoints.map(({ season, state }) => ({ season, value: state.imperialGrain })) },
          ...kingdomStateSeries(statePoints, 'grain'),
        ],
      },
      {
        title: 'Food shortages',
        description: 'Unmet food needs after each completed season.',
        unit: 'grain',
        series: kingdomStateSeries(completed, 'lastShortage'),
      },
      {
        title: 'Relief delivered',
        description: 'Actual relief paid in each season; the current season may still be in progress.',
        unit: 'grain',
        series: kingdomSeries((id) => NAMES[id], (id) => history.flatMap(({ season, measurements }) =>
          measurements.relief ? [{ season, value: measurements.relief[id] }] : [],
        )),
      },
      {
        title: 'Imperial storage losses',
        description: 'Spoilage and theft before rounding, and their combined rounded loss. Completed seasons only.',
        unit: 'grain',
        series: [
          { label: 'Spoilage', color: '#a43e2d', points: history.flatMap(({ season, measurements }) => measurements.losses ? [{ season, value: measurements.losses.spoilage }] : []) },
          { label: 'Theft', color: '#315b9a', points: history.flatMap(({ season, measurements }) => measurements.losses ? [{ season, value: measurements.losses.theft }] : []) },
          { label: 'Total rounded loss', color: '#68408f', dashed: true, points: history.flatMap(({ season, measurements }) => measurements.losses ? [{ season, value: measurements.losses.total }] : []) },
        ],
      },
    ];
  }

  if (group === 'water') {
    return [
      {
        title: 'Water allocated and delivered',
        description: 'Allocation and actual water reaching the fields. Values appear when water is resolved.',
        unit: 'water',
        series: [
          ...kingdomSeries((id) => `${NAMES[id]} allocated`, (id) => history.flatMap(({ season, measurements }) =>
            measurements.water ? [{ season, value: measurements.water.allocated[id] }] : [],
          )),
          ...kingdomSeries((id) => `${NAMES[id]} delivered`, (id) => history.flatMap(({ season, measurements }) =>
            measurements.water ? [{ season, value: measurements.water.delivered[id] }] : [],
          ), true),
        ],
      },
      {
        title: 'Actual and reported harvests',
        description: 'Harvest seasons only. Lines connect successive harvests; missing seasons are not zero.',
        unit: 'grain',
        series: [
          ...kingdomSeries((id) => `${NAMES[id]} actual`, (id) => history.flatMap(({ season, measurements }) => {
            const harvest = measurements.harvest[id];
            return harvest ? [{ season, value: harvest.actual }] : [];
          })),
          ...kingdomSeries((id) => `${NAMES[id]} reported`, (id) => history.flatMap(({ season, measurements }) => {
            const harvest = measurements.harvest[id];
            return harvest ? [{ season, value: harvest.reported }] : [];
          }), true),
        ],
      },
      {
        title: 'Tax collected',
        description: 'Grain paid by each king at harvest. Lines connect successive harvests.',
        unit: 'grain',
        series: kingdomSeries((id) => NAMES[id], (id) => history.flatMap(({ season, measurements }) => {
          const harvest = measurements.harvest[id];
          return harvest ? [{ season, value: harvest.tax }] : [];
        })),
      },
    ];
  }

  if (group === 'canals') {
    return [
      {
        title: 'Canal condition',
        description: 'True condition at the start of the game and after each completed season.',
        unit: 'condition',
        maximum: 100,
        series: [{ label: 'Canal condition', color: '#287259', points: statePoints.map(({ season, state }) => ({ season, value: state.canalCondition })) }],
      },
      {
        title: 'Funding paid',
        description: "Actual grain paid when each season's funding is resolved; partial funding is included.",
        unit: 'grain',
        series: [
          { label: 'Maintenance', color: '#287259', points: history.flatMap(({ season, measurements }) => measurements.funding ? [{ season, value: measurements.funding.maintenance }] : []) },
          { label: 'Administration', color: '#315b9a', points: history.flatMap(({ season, measurements }) => measurements.funding ? [{ season, value: measurements.funding.administration }] : []) },
          { label: 'Army', color: '#a43e2d', points: history.flatMap(({ season, measurements }) => measurements.funding ? [{ season, value: measurements.funding.army }] : []) },
        ],
      },
    ];
  }

  const politicalCharts: {
    title: string;
    field: keyof StateMeasurements['kingdoms'][KingdomId];
    description: string;
  }[] = [
    { title: 'Trust in the emperor', field: 'trust', description: "Each king's hidden trust." },
    { title: 'Perceived imperial ability', field: 'perceivedAbility', description: "Each king's belief in the emperor's ability to act." },
    { title: 'Perceived imperial willingness', field: 'perceivedWill', description: "Each king's belief in the emperor's willingness to act." },
    { title: 'Alignment with the powerful king', field: 'alignment', description: "Hidden alignment. Only the independent king's alignment changes in the current prototype." },
  ];
  return politicalCharts.map(({ title, field, description }) => ({
    title,
    description: `${description} Values are from the start of the game and completed seasons.`,
    unit: 'score',
    maximum: 100,
    series: kingdomStateSeries(statePoints, field),
  }));
}

function svgElement<K extends keyof SVGElementTagNameMap>(
  name: K,
  attributes: Record<string, string>,
): SVGElementTagNameMap[K] {
  const element = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

function format(value: number): string {
  return String(Number(value.toFixed(4)));
}

export function renderLineChart(chart: ChartData): HTMLElement {
  const figure = document.createElement('figure');
  figure.className = 'line-chart';
  const heading = document.createElement('h4');
  heading.textContent = chart.title;
  const description = document.createElement('p');
  description.textContent = chart.description;
  const axes = document.createElement('p');
  axes.className = 'chart-axes';
  axes.textContent = `Vertical axis: ${chart.unit}. Horizontal axis: season.`;
  figure.append(heading, description, axes);
  const allPoints = chart.series.flatMap((series) => series.points);
  if (allPoints.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No measurements yet.';
    figure.append(empty);
    return figure;
  }

  const width = 680;
  const height = 250;
  const left = 58;
  const right = 18;
  const top = 14;
  const bottom = 38;
  const seasons = [...new Set(allPoints.map((point) => point.season))].sort((a, b) => a - b);
  const minSeason = Math.min(...seasons);
  const maxSeason = Math.max(...seasons);
  const maxValue = chart.maximum ?? Math.max(1, ...allPoints.map((point) => point.value)) * 1.1;
  const x = (season: number): number => minSeason === maxSeason
    ? (left + width - right) / 2
    : left + (season - minSeason) / (maxSeason - minSeason) * (width - left - right);
  const y = (value: number): number => height - bottom - value / maxValue * (height - top - bottom);
  const graph = svgElement('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `${chart.title}. ${chart.description} Values are available in the chart data table.`,
  });
  for (const value of [0, maxValue / 2, maxValue]) {
    const line = svgElement('line', {
      x1: String(left), x2: String(width - right), y1: String(y(value)), y2: String(y(value)), class: 'chart-grid',
    });
    const label = svgElement('text', { x: String(left - 8), y: String(y(value) + 4), 'text-anchor': 'end' });
    label.textContent = format(value);
    graph.append(line, label);
  }
  for (const season of seasons) {
    const label = svgElement('text', { x: String(x(season)), y: String(height - bottom + 19), 'text-anchor': 'middle' });
    label.textContent = String(season);
    graph.append(label);
  }
  const xLabel = svgElement('text', { x: String((left + width - right) / 2), y: String(height - 3), 'text-anchor': 'middle' });
  xLabel.textContent = 'Season';
  graph.append(xLabel);
  for (const series of chart.series) {
    if (series.points.length > 1) {
      const line = svgElement('polyline', {
        points: series.points.map((point) => `${x(point.season)},${y(point.value)}`).join(' '),
        fill: 'none',
        stroke: series.color,
        'stroke-width': '2.5',
        ...(series.dashed ? { 'stroke-dasharray': '7 5' } : {}),
      });
      graph.append(line);
    }
    for (const point of series.points) {
      const circle = svgElement('circle', {
        cx: String(x(point.season)), cy: String(y(point.value)), r: '3.5',
        fill: series.dashed ? '#fffaf0' : series.color,
        stroke: series.color, 'stroke-width': '2',
      });
      const title = svgElement('title', {});
      title.textContent = `Season ${point.season}, ${series.label}: ${point.value} ${chart.unit}`;
      circle.append(title);
      graph.append(circle);
    }
  }
  figure.append(graph);

  const legend = document.createElement('ul');
  legend.className = 'chart-legend';
  for (const series of chart.series) {
    const item = document.createElement('li');
    const swatch = document.createElement('span');
    swatch.className = 'chart-swatch';
    swatch.style.borderColor = series.color;
    if (series.dashed) swatch.style.borderTopStyle = 'dashed';
    swatch.setAttribute('aria-hidden', 'true');
    item.append(swatch, document.createTextNode(series.label));
    legend.append(item);
  }
  figure.append(legend);

  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = `View ${chart.title.toLowerCase()} data`;
  const table = document.createElement('table');
  const caption = document.createElement('caption');
  caption.textContent = `${chart.unit}; values rounded to four decimal places. A dash means no measurement.`;
  const head = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const seriesHeader = document.createElement('th');
  seriesHeader.scope = 'col';
  seriesHeader.textContent = 'Series';
  headerRow.append(seriesHeader);
  for (const season of seasons) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = `Season ${season}`;
    headerRow.append(cell);
  }
  head.append(headerRow);
  const body = document.createElement('tbody');
  for (const series of chart.series) {
    const row = document.createElement('tr');
    const label = document.createElement('th');
    label.scope = 'row';
    label.textContent = series.label;
    row.append(label);
    for (const season of seasons) {
      const cell = document.createElement('td');
      const point = series.points.find((item) => item.season === season);
      cell.textContent = point ? format(point.value) : '-';
      row.append(cell);
    }
    body.append(row);
  }
  table.append(caption, head, body);
  details.append(summary, table);
  figure.append(details);
  return figure;
}
