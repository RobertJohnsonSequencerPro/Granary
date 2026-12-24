# The Granary: design handoff

Planning notes from the conversation on December 24, 2026. This is a record of the direction so far, not a finished specification. No game code has been written as part of this planning discussion.

## 1. The concept

The Granary is a single-player game in which the player is the emperor of a fictional empire inspired by ancient Mesopotamia. The first scenario centers on food security and political power: the emperor must govern an empire dependent on grain and canals while preventing the regional kings from acquiring enough collective influence to constrain or overthrow the throne.

The game's intellectual appeal should come from **good governance and politics**: designing policy, interpreting uncertain reports, managing factions and alliances, co-opting opponents, and deciding when and how to suppress threats. Eventually, characters, writing, and artwork should provide much of its aesthetic and emotional appeal.

The setting is inspired by a real early civilization so there is material to draw on, but the empire itself is fictional. Specific historical details, period, and fidelity have not yet been chosen.

## 2. First scenario and objectives

The working starting point is a **12-season scenario**, representing three years, with a handful of regional kings. The exact number of kings and the map remain open.

The emperor has two connected priorities:

1. Keep famine and resulting social unrest from weakening imperial authority.
2. Depose the most powerful king, dispossess the king's heirs, and divide the king's lands among other kings in a way they accept as just.

The powerful king has accumulated wealth and influence and is covertly building a coalition. Other kings may follow that king's lead, potentially leaving the emperor unable to act independently. The king is not yet an open rival or claimant; the danger is the growth of a power center capable of weakening the throne.

Suppression may contain the king for a long time, but it does not resolve the underlying threat: the king can continue influencing others covertly. The intended decisive outcome removes both the king and the heirs from power. An aggressive removal that convinces the other kings they could be next may inspire rebellion rather than consolidate imperial authority.

For the other kings to accept the outcome, they should believe their own thrones are more secure, their people are better provided for, and the deposed king had it coming. The outcome must *feel just* to them. How that acceptance is measured, whether all kings must accept it, and the exact victory and end-of-scenario rules remain to be designed.

Famine is a constant threat rather than a single scheduled event. In the first version, famine weakens the emperor and makes it harder to depose the powerful king while consolidating influence; it is not intended to cause immediate defeat simply by crossing an as-yet-unspecified threshold. In a fuller game, famine could lead to the spontaneous or externally assisted overthrow of regional kings, with their weak replacements tending to become puppets loyal to the powerful king. That succession mechanic is a future possibility, not a first-version requirement.

## 3. Seasonal play

Play proceeds in seasons. Each season the emperor receives reports and counsel from multiple sources, digests them, and acts. A proposed cycle is:

1. Receive reports, correspondence, and counsel.
2. Set or adjust policies, allocate resources, and issue administrative and political orders.
3. Resolve production, consumption, administration, political actions, and their consequences.
4. Receive the next set of observations and communications.

The exact ordering, number of actions, decision limits, and timing of results are not settled. The cycle should expose meaningful tradeoffs and allow consequences to develop over multiple seasons.

## 4. Grain, food security, and administration

For the first playable version, **grain is the primary resource**. Taxes contribute to imperial stores; spending on the state competes with food reserves. This is an intentional simplification, not a decision that a later game can never have money or other resources.

Important elements include:

- Regional grain production and the effects of water availability and canal condition.
- Tax rates that can differ by king, tax collection, and the risk that payments decline if monitoring and enforcement are neglected.
- Granary policy: how much to store and when to open stores to feed the poor.
- Ongoing storage losses from spoilage and theft, even while granaries are closed.
- Variable spoilage associated with factors such as humidity and infestation, making it difficult to distinguish from theft.
- Reports about granary contents that are uncertain; investigations or audits can improve understanding but cost resources.
- Spending on administrators, spies, enforcement, canals, and the army, all of which competes with stored grain.

The user described reports and monitoring as costing money in the ordinary sense, then agreed to start with grain as the common resource. The details of converting grain into services, maintaining local versus imperial stores, transport, and physical accounting have not been designed.

Tax payments are accompanied by a report prepared by the king's administrators. The report can be more or less truthful. A king may cheat for personal gain or because the kingdom is struggling; a bad harvest can also make an honest king look dishonest. The emperor's own administrators and spies provide independent reports, with uncertainty affected by the resources invested in them.

## 5. Canals and water sharing

The canal system is central to both production and politics. The emperor sets and enforces water-sharing policy, funds maintenance and improvements, and assesses the condition of the system. Canal infrastructure can deteriorate or break down if maintenance is neglected, reducing production in the kingdoms it serves.

Upstream users have a disproportionate ability to take more than their lawful share. This makes enforcement and independent information valuable. Water can also become a political favor: the emperor may grant a king an unfair share or allow it to happen, potentially harming downstream kingdoms.

Ministers report on canal condition and water sharing. Those reports can be investigated at additional cost. The emperor can also seek to conceal favorable treatment or order a false report, creating political opportunities and risks if other sources or the affected kingdoms contradict it.

The actual geography, network, seasonal water model, and precise relation between water and harvests are open design questions.

## 6. Kings, influence, and force

Regional kings have their own resources, interests, and political situations. Their behavior should not reduce to a single good/bad or loyal/disloyal switch. The envisioned influence engine can update factors such as:

- Loyalty to the emperor and willingness to cooperate.
- Boldness and willingness to challenge authority.
- Concern for the security of their own thrones.
- Concern for their citizens.
- Relationships, alliances, and willingness to support a coalition.
- Honesty in tax and water-sharing behavior.
- Beliefs about the emperor, other kings, and relevant events.

These are directions for the model, not a finalized list of numeric attributes or formulas. Kings' material conditions and their perceptions should matter. For example, a king who seems to be cheating may actually have suffered a poor harvest.

The emperor can use officials, spies, intimidation, and the suggestion of superior knowledge to discourage cheating and weaken the resolve of kings inclined to defy the throne. An army exists but is not directly usable or tactically controlled in early versions. Its implied threat supports the possibility of removing a king. Army spending could affect how intimidating it is, while competing with grain storage. The details and consequences of force remain to be designed.

Other relevant political actions include patronage, preferential policies, managing rivalries, accusations, presenting evidence, and removing or redistributing power. Their exact availability and costs in the first playable version are not yet fixed.

## 7. Uncertainty, reports, and truth

A central design principle is that **information explaining the game and its rules should be correct**, while information about the simulated world should often be uncertain. The uncertainty must be apparent to the player, whether through explicit qualifications or conflicting reports from different sources.

Uncertain subjects include harvests, tax compliance, coalitions, water sharing, granary contents and losses, and canal condition. More spending on spies and administrators may improve information or make it available sooner, but it should not automatically make every report certain. Audits are expensive, and corruption remains a threat.

A useful proposed separation for the simulation is:

1. **Actual conditions:** what has happened in the world.
2. **Reports and evidence:** claims, sources, and the possibility of corroboration or exposure.
3. **Beliefs:** what each king or official believes or suspects.
4. **Responses:** how those beliefs interact with interests, relationships, and perceived legitimacy.

This separation should allow, for example, a genuine accusation to be doubted or a fabricated case to persuade someone and later unravel. It is an architectural design direction, not a completed rules specification. Players should know when they themselves ordered a falsehood, while remaining uncertain about information they receive from others.

## 8. Official narratives and covert action

Ministers can produce reports shared with the kings, especially concerning the canal system, water sharing, and granaries. Reports are therefore both information for decision-making and instruments of political influence. The emperor may want to hide preferential treatment, support an ally, damage a rival, or make the removal of the powerful king appear justified.

The user wants to explore all of the following:

- Concealing a real action or transfer.
- Selectively disclosing truthful information.
- Ordering a false report about water or granaries.
- Publicizing genuine evidence against a king.
- Creating or planting false evidence against a king.
- Using intermediaries to spread rumors.

These are possibilities for the design; inclusion of every action in the first playable build has not been decided. Covert elements are expected to matter in making the decisive action against the powerful king appear just. This does not require every covert action to be a fabrication.

An illustrative situation: the emperor quietly favors an upstream king and orders a report concealing the diversion. A downstream king may still experience reduced water or production, raising suspicion. Independent reports or other evidence may expose the deception. The exact rules for suspicion, exposure, credibility, and consequences remain open.

Spending on spies may generate more evidence against the powerful king or generate it more quickly. Initially the emperor has very little provable evidence. How evidence is obtained, evaluated, fabricated, shared, and challenged needs further design.

## 9. Bribes and patronage

Value can flow **upward** as bribes to the emperor and **downward** as patronage to kings. A king might seek better water sharing, preferential access to granaries, forgiveness after being caught cheating, general goodwill to call upon later, or action against a rival. Bribes might also be redirected into direct patronage for other kings or indirect, concealed transfers that fill a particular king's granaries.

The significance of a bribe being off the record is promising but **not decided**. Options discussed include:

- The payment creates a political expectation and potential evidence, but joins ordinary imperial stores.
- It forms a separate unrecorded grain reserve that can fund covert action.
- It does both.

A private gift need not spell out an enforceable bargain: both sides may have expectations, and they may disagree about what was promised. Favoritism and hidden transfers may be politically damaging if discovered. The handling of separate reserves, secrecy, discovery, expectations, and accounting remains open.

## 10. Letters and commitments

The emperor and kings communicate through letters expressing intentions. Written communications can be shared as evidence, so a clear statement of intention can constrain the sender like a promise. This creates a reason for diplomatic ambiguity.

For the first version, the chosen direction is to **assemble letters from authored statements**, rather than require free-form composition or AI-generated writing. For example, a letter might combine a request, an accusation, and an offer. The exact structure and available statements are not settled.

Statements can carry implications or commitments, but other characters need not reveal their genuine intentions in their correspondence. How promises are represented, interpreted, shared, challenged, and judged—as well as how ambiguity is conveyed—is still to be designed.

An eventual agentic writing system might give verbal expression to the kings' changing motivations and weights. The underlying influence engine need not be agentic, and AI-generated text is not a requirement for the initial prototype.

## 11. Imperial officials

The user wants a **small number of named officials with their own interests**. Possible roles discussed were a canal minister, a granary overseer, and a chief of spies. These roles and the number of officials are examples, not a final cast.

Officials may have responsibilities, personal interests, and relationships with kings. They can provide valuable reports, but corruption, competing interests, and the uncertainty of their information matter. A minister asked to falsify a report could gain knowledge that creates leverage over the emperor.

It remains undecided whether the player can appoint or dismiss officials in the first version. Alternatives discussed:

- Keep the initial cast fixed and allow orders and relationship management.
- Allow appointments and dismissals, with the added need to design replacements and transitions.
- Allow dismissal and replacement from a small predetermined pool.

One proposed principle is that an official's knowledge should not disappear merely because they leave office. The user's preference about which aspects of official relationships are most interesting was not yet obtained; the last question on that subject was interrupted.

## 12. Technology and prototype direction

The chosen starting direction is **TypeScript for both the simulation and a browser-based interface**. The first interface should be simple and text-oriented; artwork, maps, and animation are later additions.

The recommended architecture is to separate the simulation rules from presentation so they can be exercised independently and the interface can evolve. Reproducible random seeds were proposed to help investigate simulation outcomes. Specific libraries, frameworks, persistence, packaging, data formats, and deployment have not been chosen.

The prototype should prioritize the simulation, story foundations, and early character design rather than a polished aesthetic. Authored letters and textual reports can convey the world initially. A later graphical browser interface is compatible with this direction. A later move to a dedicated game engine is also possible, but may require interface work and translation of simulation code.

## 13. Proposed development sequence

This is a working sequence, not authorization to start coding:

1. **Finish the design of the first scenario.** Define the actors, geography, objectives, initial conditions, seasonal decisions, and the information each actor can access.
2. **Specify the simulation rules.** Work out grain flows, water and maintenance, reports and uncertainty, political influence, evidence, and consequences. Decide which concepts are essential for the first playable slice.
3. **Implement and test the simulation separately from the interface.** Use repeatable scenarios to inspect seasonal outcomes, uncertainty, and political tradeoffs.
4. **Add a minimal browser interface.** Present reports, policies, actions, and authored correspondence using text and simple controls.
5. **Playtest and tune the 12-season scenario.** Look for meaningful tradeoffs, understandable uncertainty, plausible character responses, and a challenging but achievable political objective.
6. **Expand later.** Richer characters and writing, artwork, maps and animation, more extensive political and succession systems, and potentially agentic correspondence can follow.

This sequence and the breadth of the first slice are still subject to discussion. No implementation, testing, framework selection, or asset production has started.

## 14. Open questions for the next session

- **Officials:** What should be most interesting about managing them—loyalty, appointments and replacement, secrets and leverage, or something else? Can they act against the emperor, and how independently?
- **Scenario cast and geography:** How many kings and officials? Who is upstream or downstream, and which kingdoms share canal infrastructure?
- **Seasonal decisions:** What can the emperor do each season, in what order, and with what limits? When do decisions and reports take effect?
- **Food and resource rules:** How are production, population needs, taxes, reserves, storage losses, maintenance, and resource transfers represented? Which details are essential at first?
- **Famine and unrest:** How do they weaken the emperor, and how do those effects recover or compound without making famine an automatic immediate loss?
- **Political legitimacy:** How do kings judge evidence, justice, safety, and benefits? How much agreement is necessary for the final outcome, and when is it assessed?
- **Powerful king:** What covert coalition activity occurs over time, what evidence might exist, and how can the emperor slow or decisively end the threat?
- **Influence and agency:** Which motivations are stable character traits, which change over time, and what actions can kings take independently?
- **Reports and investigation:** How is uncertainty communicated? How do audits, spies, source credibility, conflicting reports, and discovery of deception work?
- **Covert action:** Which reporting, evidence, rumor, and concealment options belong in the first playable slice, and what risks do they create?
- **Bribes and patronage:** Is there a separate off-record reserve? What expectations do payments create, and how can secret transfers be detected?
- **Letters:** How are authored statements combined, what counts as a commitment, and how can a recipient share or contest a letter?
- **Army:** How does spending affect intimidation and the risks of enforcement, without introducing direct military control?
- **Technical choices:** Which TypeScript tools and browser framework, if any, are appropriate once the mechanics and interface scope are clearer?

## 15. Suggested way to resume

Continue the interrupted discussion about officials and what makes managing them interesting. Then choose a small scenario cast and work through one illustrative season: reports received, grain and water decisions, a letter or covert action, and how different kings and officials respond. Use that example to identify the minimum rules needed before committing to formulas or implementation.
