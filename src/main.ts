import {
  beginSeason,
  createGame,
  getDeveloperView,
  getView,
  KINGDOMS,
  NAMES,
  resolveShortfall,
  respondToHarvest,
} from './simulation';
import type { Amounts, FundingCategory, Game, Policy, ProjectOrder, Report } from './simulation';
import { CHART_GROUPS, getCharts, renderLineChart } from './charts';
import type { ChartGroup } from './charts';
import './style.css';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('The application container was not found.');

let game: Game = createGame();
let startingSeed = 42;
let errorMessage = '';
let developerPanelOpen = false;
let chartGroup: ChartGroup = 'grain';

function requiredForm(id: string): HTMLFormElement {
  const form = document.querySelector<HTMLFormElement>(id);
  if (!form) throw new Error(`The ${id} form was not found.`);
  return form;
}

function numberField(form: FormData, name: string): number {
  const value = form.get(name);
  if (typeof value !== 'string' || value.trim() === '') throw new Error(`${name} is required.`);
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) throw new Error(`${name} must be a number.`);
  return parsed;
}

function amounts(form: FormData, prefix: string): Amounts {
  return {
    upstream: numberField(form, `${prefix}-upstream`),
    independent: numberField(form, `${prefix}-independent`),
    downstream: numberField(form, `${prefix}-downstream`),
  };
}

function priority(form: FormData): FundingCategory[] {
  return [1, 2, 3].map((index) => {
    const value = form.get(`priority-${index}`);
    if (value !== 'relief' && value !== 'canals' && value !== 'government') {
      throw new Error('Choose a valid funding priority.');
    }
    return value;
  });
}

function projectOrder(form: FormData): ProjectOrder {
  const value = form.get('project');
  if (value !== 'work' && value !== 'stabilize' && value !== 'leave' && value !== 'start-storage') {
    throw new Error('Choose a valid project order.');
  }
  return value;
}

function readPolicy(form: HTMLFormElement): Policy {
  const data = new FormData(form);
  return {
    water: amounts(data, 'water'),
    tax: amounts(data, 'tax'),
    relief: amounts(data, 'relief'),
    maintenance: numberField(data, 'maintenance'),
    administration: numberField(data, 'administration'),
    army: numberField(data, 'army'),
    project: projectOrder(data),
    priority: priority(data),
  };
}

function showError(error: unknown): void {
  if (error instanceof Error) {
    errorMessage = error.message;
  } else {
    console.error(error);
    errorMessage = 'An unexpected error occurred. See the browser console for details.';
  }
  const alert = document.querySelector<HTMLElement>('#error');
  if (!alert) throw new Error('The error message could not be displayed.');
  alert.textContent = errorMessage;
  alert.hidden = false;
}

function field(name: string, value: number, max: number, step = '0.1', label?: string): string {
  return `<input name="${name}" type="number" min="0" max="${max}" step="${step}" value="${value}" ${label ? `aria-label="${label}"` : ''} required>`;
}

function priorityFields(selected: FundingCategory[]): string {
  const labels: Record<FundingCategory, string> = {
    relief: 'Standing relief',
    canals: 'Canal project',
    government: 'Administration and army',
  };
  const categories: FundingCategory[] = ['relief', 'canals', 'government'];
  return [1, 2, 3].map((index) => `
    <label>Priority ${index}
      <select name="priority-${index}">
        ${categories.map((category) =>
          `<option value="${category}" ${selected[index - 1] === category ? 'selected' : ''}>${labels[category]}</option>`
        ).join('')}
      </select>
    </label>
  `).join('');
}

function projectField(selected: ProjectOrder): string {
  const orders: [ProjectOrder, string][] = [
    ['work', 'Continue or resume current project (3 grain)'],
    ['stabilize', 'Stabilize current work (up to 1 grain)'],
    ['leave', 'Abandon active work without stabilization'],
    ['start-storage', 'Start upstream storage basin (3 grain)'],
  ];
  return `
    <label>Canal project
      <select name="project">
        ${orders.map(([value, label]) =>
          `<option value="${value}" ${selected === value ? 'selected' : ''}>${label}</option>`
        ).join('')}
      </select>
    </label>
  `;
}

function spendingFields(policy: Policy): string {
  return `
    <div class="fields">
      <label>Routine canal maintenance (grain per season)
        ${field('maintenance', policy.maintenance, 5, '1')}
      </label>
      <label>Administration and spies (grain per season)
        ${field('administration', policy.administration, 5, '1')}
      </label>
      <label>Army (grain per season)
        ${field('army', policy.army, 5, '1')}
      </label>
      ${projectField(policy.project)}
    </div>
  `;
}

function policyForm(policy: Policy): string {
  return `
    <form id="policy-form">
      <h2>Seasonal policies</h2>
      <p>Policies persist until changed. Water allocations must total 10 units. Taxes are percentages of each reported harvest.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kingdom</th><th>Water</th><th>Tax %</th><th>Standing relief</th></tr></thead>
          <tbody>
            ${KINGDOMS.map((id) => `
              <tr><th scope="row">${NAMES[id]}</th>
                <td>${field(`water-${id}`, policy.water[id], 10, '0.1', `${NAMES[id]} water`)}</td>
                <td>${field(`tax-${id}`, policy.tax[id], 50, '0.1', `${NAMES[id]} tax percent`)}</td>
                <td>${field(`relief-${id}`, policy.relief[id], 10, '0.1', `${NAMES[id]} standing relief`)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      ${spendingFields(policy)}
      <h3>Standing funding priorities</h3>
      <p>If funds are insufficient, commitments are funded in this order. Relief is distributed upstream, independent, then downstream; the canal project is funded before routine maintenance, and administration before the army. Partial relief, maintenance, and government funding are possible.</p>
      <div class="fields">${priorityFields(policy.priority)}</div>
      <button type="submit">Advance season ${game.season}</button>
    </form>
  `;
}

function shortfallForm(policy: Policy): string {
  return `
    <form id="shortfall-form">
      <h2>Funding shortfall</h2>
      <p>The overseer has discovered that the planned commitments cannot all be met. Adjust spending or reorder commitments before funding. Water and harvest decisions already made cannot be changed here. The exact amount in the granary remains uncertain.</p>
      <h3>Standing relief</h3>
      <div class="fields">
        ${KINGDOMS.map((id) =>
          `<label>${NAMES[id]} standing relief ${field(`relief-${id}`, policy.relief[id], 10)}</label>`
        ).join('')}
      </div>
      ${spendingFields(policy)}
      <h3>Funding priorities</h3>
      <div class="fields">${priorityFields(policy.priority)}</div>
      <button type="submit">Fund the revised commitments</button>
    </form>
  `;
}

function reliefForm(): string {
  return `
    <form id="relief-form">
      <h2>Harvest response</h2>
      <p>Standing relief has been applied. Choose additional grain for each kingdom before local food needs are met. If stores run short, relief is distributed upstream, independent, then downstream; reports will show any shortfall.</p>
      <div class="fields">
        ${KINGDOMS.map((id) => `<label>${NAMES[id]} additional relief ${field(`relief-${id}`, 0, 10)}</label>`).join('')}
      </div>
      <button type="submit">Send relief and finish season</button>
    </form>
  `;
}

function reportItem(report: Report): HTMLLIElement {
  const item = document.createElement('li');
  if (typeof report === 'string') {
    item.textContent = report;
    return item;
  }
  item.append(document.createTextNode(report.text));
  const details = document.createElement('details');
  details.className = 'estimate-ranges';
  const summary = document.createElement('summary');
  summary.textContent = report.estimates.length === 1
    ? 'Show imperial estimate range'
    : 'Show imperial estimate ranges';
  const list = document.createElement('ul');
  for (const estimate of report.estimates) {
    const range = document.createElement('li');
    range.textContent = `${estimate.label}: ${estimate.low} to ${estimate.high} ${estimate.unit}.`;
    list.append(range);
  }
  details.append(summary, list);
  item.append(details);
  return item;
}

function render(): void {
  if (!root) throw new Error('The application container was not found.');
  const view = getView(game);
  const status = view.phase === 'finished'
    ? 'Experiment complete'
    : `Season ${view.season} of 12${view.season % 2 === 0 ? ' - harvest season' : ' - growing season'}`;
  root.innerHTML = `
    <main>
      <header>
        <p class="eyebrow">A game of grain, water, and power</p>
        <h1>The Granary</h1>
        <p>Experimental simulation &middot; ${status} &middot; Seed ${startingSeed}</p>
        <p>This early prototype explores the seasonal economy and basic political signals. The political endgame, investigations, and save games are not implemented yet.</p>
      </header>
      <div id="error" class="error" role="alert" ${errorMessage ? '' : 'hidden'}></div>
      <section aria-labelledby="reports-title">
        <h2 id="reports-title">Reports to the emperor</h2>
        <p>Reports may be uncertain. A king's harvest report may be false.</p>
        <ul id="reports"></ul>
      </section>
      <section aria-labelledby="projects-title">
        <h2 id="projects-title">Canal projects</h2>
        <ul id="projects"></ul>
      </section>
      <section>
        <details>
          <summary>Past seasonal reports (${view.history.length})</summary>
          <div id="history"></div>
        </details>
      </section>
      <section aria-label="Decisions">
        ${view.phase === 'policy' ? policyForm(view.policy) : ''}
        ${view.phase === 'shortfall' ? shortfallForm(view.policy) : ''}
        ${view.phase === 'harvest-relief' ? reliefForm() : ''}
        ${view.phase === 'finished' ? '<p>The experiment has ended. Start a new game to try different policies.</p>' : ''}
      </section>
      <section class="developer-panel">
        <details id="developer-panel" ${developerPanelOpen ? 'open' : ''}>
          <summary>Developer calculations (reveals hidden state)</summary>
          <div id="developer-content"></div>
        </details>
      </section>
      <section class="restart">
        <form id="restart-form">
          <label>New game seed <input name="seed" type="number" min="0" max="4294967295" step="1" value="${startingSeed}" required></label>
          <button type="submit" class="secondary">Start new game</button>
        </form>
        <p>Starting again discards the current game. The same seed and decisions reproduce the same results.</p>
      </section>
    </main>
  `;
  const error = document.querySelector<HTMLElement>('#error');
  const reports = document.querySelector<HTMLUListElement>('#reports');
  const projects = document.querySelector<HTMLUListElement>('#projects');
  const history = document.querySelector<HTMLDivElement>('#history');
  const developerPanel = document.querySelector<HTMLDetailsElement>('#developer-panel');
  const developerContent = document.querySelector<HTMLDivElement>('#developer-content');
  if (!error || !reports || !projects || !history || !developerPanel || !developerContent) {
    throw new Error('The game view could not be rendered.');
  }
  error.textContent = errorMessage;
  for (const report of view.reports) reports.append(reportItem(report));
  for (const project of view.projects) {
    const item = document.createElement('li');
    item.textContent = `${project.name}: ${project.status}, ${project.progress}/2 work stages complete.`;
    projects.append(item);
  }
  for (const entry of [...view.history].reverse()) {
    const heading = document.createElement('h3');
    heading.textContent = `Season ${entry.season}`;
    const list = document.createElement('ul');
    for (const report of entry.reports) list.append(reportItem(report));
    history.append(heading, list);
  }

  function renderDeveloperContent(): void {
    if (!developerPanel || !developerContent) throw new Error('The developer panel could not be rendered.');
    developerContent.replaceChildren();
    if (!developerPanel.open) return;
    const developer = getDeveloperView(game);
    const warning = document.createElement('p');
    warning.textContent = 'Development only: true reserves, hidden king beliefs, random draws, and actual calculations are shown below. This does not change the simulation.';
    const chartsHeading = document.createElement('h3');
    chartsHeading.textContent = 'Seasonal charts';
    const chartsExplanation = document.createElement('p');
    chartsExplanation.textContent = 'Season 0 is the initial state. Closing values appear after a season ends; event values appear when resolved.';
    const chartLabel = document.createElement('label');
    chartLabel.textContent = 'Chart group';
    const chartSelect = document.createElement('select');
    chartSelect.id = 'developer-chart-group';
    for (const group of CHART_GROUPS) {
      const option = document.createElement('option');
      option.value = group.id;
      option.textContent = group.label;
      option.selected = group.id === chartGroup;
      chartSelect.append(option);
    }
    chartLabel.append(chartSelect);
    const charts = document.createElement('div');
    charts.id = 'developer-charts';
    function renderCharts(): void {
      charts.replaceChildren(...getCharts(developer, chartGroup).map(renderLineChart));
    }
    chartSelect.addEventListener('change', () => {
      const selected = CHART_GROUPS.find((group) => group.id === chartSelect.value);
      if (!selected) throw new Error('The selected chart group is invalid.');
      chartGroup = selected.id;
      renderCharts();
    });
    renderCharts();
    const currentHeading = document.createElement('h3');
    currentHeading.textContent = 'Current hidden state';
    const current = document.createElement('pre');
    current.textContent = JSON.stringify(developer.current, null, 2);
    const traceHeading = document.createElement('h3');
    traceHeading.textContent = 'Calculation history';
    developerContent.append(warning, chartsHeading, chartsExplanation, chartLabel, charts, currentHeading, current, traceHeading);
    if (developer.calculations.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'Calculations will appear after the first season begins.';
      developerContent.append(empty);
    }
    for (const season of [...developer.calculations].reverse()) {
      const section = document.createElement('details');
      section.open = season === developer.calculations.at(-1);
      const summary = document.createElement('summary');
      summary.textContent = `Season ${season.season} (${season.entries.length} calculations)`;
      const entries = document.createElement('ol');
      for (const calculation of season.entries) {
        const item = document.createElement('li');
        const stage = document.createElement('strong');
        stage.textContent = `${calculation.stage}: `;
        item.append(stage, document.createTextNode(calculation.detail));
        entries.append(item);
      }
      section.append(summary, entries);
      developerContent.append(section);
    }
  }

  developerPanel.addEventListener('toggle', () => {
    developerPanelOpen = developerPanel.open;
    renderDeveloperContent();
  });
  if (developerPanel.open) renderDeveloperContent();

  document.querySelector<HTMLFormElement>('#policy-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      beginSeason(game, readPolicy(requiredForm('#policy-form')));
      errorMessage = '';
      render();
    } catch (error) {
      showError(error);
    }
  });
  document.querySelector<HTMLFormElement>('#shortfall-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      const data = new FormData(requiredForm('#shortfall-form'));
      resolveShortfall(game, {
        relief: amounts(data, 'relief'),
        maintenance: numberField(data, 'maintenance'),
        administration: numberField(data, 'administration'),
        army: numberField(data, 'army'),
        project: projectOrder(data),
        priority: priority(data),
      });
      errorMessage = '';
      render();
    } catch (error) {
      showError(error);
    }
  });
  document.querySelector<HTMLFormElement>('#relief-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      respondToHarvest(game, amounts(new FormData(requiredForm('#relief-form')), 'relief'));
      errorMessage = '';
      render();
    } catch (error) {
      showError(error);
    }
  });
  requiredForm('#restart-form').addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      const seed = numberField(new FormData(requiredForm('#restart-form')), 'seed');
      game = createGame(seed);
      startingSeed = seed;
      errorMessage = '';
      render();
    } catch (error) {
      showError(error);
    }
  });
}

render();
