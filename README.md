# The Granary

An early, text-oriented browser prototype of a single-player game about grain, canals, and imperial politics. The simulation's numbers and formulas are provisional and intended for playtesting.

## Run locally

Install Node.js 24 or later, then in a terminal in this directory:

```powershell
npm ci
npm run dev
```

Open the local address printed by Vite. The development server listens on the local machine only. Stop it with Ctrl+C. To check the project:

```powershell
npm test
npm run build
```

Games exist only in the browser's memory and are lost on refresh. A new game with the same seed and decisions reproduces the same results.

For development, expand **Developer calculations** to inspect line charts, true state, and the recorded calculations and random draws for each season. Use the chart-group selector to switch between grain, water, canals, and politics; charts with measurements include a data table. Season 0 is the initial state. Closing-state measurements appear after a season completes, while water, harvest, and funding measurements appear when resolved. This panel reveals information normally hidden from the player, but opening or closing it does not change the simulation. Traces and charts are kept only for the current game and begin with the first season played after starting it.

## Playing the experiment

- The experiment lasts 12 seasons; harvests and taxes occur in seasons 2, 4, 6, 8, 10, and 12. People need food every season.
- Set water allocations totaling 10, tax rates, standing relief, routine maintenance, administration, the army, a project order, and funding priorities. Policies carry over unless changed. Completing a project resets its order so no other project starts automatically.
- Both growing seasons affect a harvest. If water reaching a kingdom's fields falls below 1 unit in either season, the harvest suffers lasting damage.
- Taxes are paid before local food needs. A king can underreport a harvest while paying the tax implied by that report. Harvest and local-store estimates are uncertain; harvest-season local-store estimates are made after tax but before standing relief.
- In a harvest season, review the reports after standing commitments are funded, then send additional relief before food needs are resolved. Relief is possible in every season.
- If the granary cannot cover planned commitments, revise spending and choose the funding order. Water and harvest decisions already made cannot be changed. Relief is distributed upstream, independent, then downstream. The selected canal project is funded before routine maintenance, and administration before the army. Relief, maintenance, and government spending can be partially funded; reports show what was paid.
- In-progress canal work costs 3 grain per season. Stabilizing exposed or damaged work costs 1. Abandoned work is damaged and continues to deteriorate until stabilized or resumed. The inherited downstream repair improves the channel when completed. The optional upstream basin adds a small amount of upstream water after completion. Project benefits start in the following season.
- Routine maintenance costs up to the amount allocated each season. At 2 grain it offsets ordinary channel deterioration; less allows gradual wear, and more improves condition. Damaged, unstabilized work causes additional deterioration.
- Administration affects later reports and the likelihood of diversion and underreporting. Army funding affects kings' perceptions. Public protests are clues, not proof of an alliance.
- Completed seasonal reports remain available during the current game so the emperor can compare earlier payments, estimates, and protests.
- Grain can be lost to spoilage and theft. Imperial estimates show a single number, with the estimated range available to expand. Their ranges contain the true value but are not centered on it; the displayed number is the rounded midpoint. Kings' reported figures are single numbers and can be false.

The prototype has simplified political reactions, but **no political victory or defeat yet**. Deposition, the plot against the downstream king, investigations, repayment demands, letters, a full influence model, and save games are not implemented. Finishing season 12 ends the experiment without evaluating the scenario's eventual victory conditions.

The longer-term design and open questions are in [the design handoff](THE-GRANARY-DESIGN-HANDOFF.md); a shorter summary is in [the collaborator overview](THE-GRANARY-COLLABORATOR-OVERVIEW.md). A paper draft of one season, for reading aloud to test players, is in [the Season 1 draft](THE-GRANARY-SEASON-1-DRAFT.md).
