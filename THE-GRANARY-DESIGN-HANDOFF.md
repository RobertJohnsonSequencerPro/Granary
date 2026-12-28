# The Granary: design handoff

Planning notes from conversations on December 24–27, 2026. This is a record of the direction so far, not a finished specification. An initial experimental simulation and text-oriented browser interface now exist; see [README.md](README.md) for what is implemented and how to run it.

## 1. The concept

The Granary is a single-player game in which the player is the emperor of a fictional empire inspired by ancient Mesopotamia. The first scenario centers on food security and political power: the emperor must govern an empire dependent on grain and canals while preventing the regional kings from acquiring enough collective influence to constrain or overthrow the throne.

The game's intellectual appeal should come from **good governance and politics**: designing policy, interpreting uncertain reports, managing factions and alliances, co-opting opponents, and deciding when and how to suppress threats. Eventually, characters, writing, and artwork should provide much of its aesthetic and emotional appeal.

The setting is inspired by a real early civilization so there is material to draw on, but the empire itself is fictional. Specific historical details, period, and fidelity have not yet been chosen.

## 2. First scenario and objectives

The first playable slice is a **12-season scenario**, representing three years, starting with three regional kings for testing. Three may not provide enough political complexity; playtesting should establish whether the cast needs to grow. The draft cast comprises a powerful upstream king, a downstream king dependent on reliable water, and a third king with a more secure harvest who values independence. Their names, personalities, exact geography, and starting conditions remain to be designed.

The emperor has two connected priorities:

1. Keep famine and resulting social unrest from weakening imperial authority.
2. Depose the most powerful king, dispossess the king's heirs, and divide the king's lands among other kings in a way they accept as just.

The powerful king has accumulated wealth and influence and is covertly building a coalition. Other kings may follow that king's lead, potentially leaving the emperor unable to act independently. The king is not yet an open rival or claimant; the danger is the growth of a power center capable of weakening the throne.

Suppression may contain the king for a long time, but it does not resolve the underlying threat: the king can continue influencing others covertly. The intended decisive outcome removes both the king and the heirs from power. An aggressive removal that convinces the other kings they could be next may inspire rebellion rather than consolidate imperial authority.

For the other kings to accept the outcome, they should believe their own thrones are more secure, their people are better provided for, and the deposed king had it coming. The outcome must *feel just* to them. How that acceptance is measured, whether all kings must accept it, and the exact victory and end-of-scenario rules remain to be designed.

At the end of the scenario, severely weakening the powerful king can count as a **partial win** even if the king has not been removed. The relevant dimensions are lost support from other kings, lost wealth or access to resources, and lost territory or authority. The combination and thresholds that constitute severe weakening remain to be designed and tested. Full success remains the decisive removal, dispossession, and accepted redistribution described above.

A successful plot by the powerful upstream king and the independent king to eliminate the downstream king and divide the spoils ends the scenario immediately in imperial defeat. This is a distinct political defeat condition; famine alone is not intended to cause immediate defeat.

Such a plot takes time and cannot be kept entirely secret. Before it succeeds, the emperor should see indications of a deteriorating position, such as weakening influence, declining tax receipts, and the independent king withholding support for moves against the upstream king. The precise warning signals, timing, and available interventions remain to be designed; their interpretation can still be uncertain.

Famine is a constant threat rather than a single scheduled event. In the first version, famine weakens the emperor and makes it harder to depose the powerful king while consolidating influence; it is not intended to cause immediate defeat simply by crossing an as-yet-unspecified threshold. In a fuller game, famine could lead to the spontaneous or externally assisted overthrow of regional kings, with their weak replacements tending to become puppets loyal to the powerful king. That succession mechanic is a future possibility, not a first-version requirement.

## 3. Seasonal play

Play proceeds in seasons. Each season the emperor receives reports and counsel from multiple sources, digests them, and acts. The draft cycle is:

1. Receive reports, correspondence, and counsel.
2. Set or adjust policies, allocate resources, and issue administrative and political orders.
3. Resolve water conditions and the other events of the season.
4. In a harvest season, resolve the harvest and collect taxes; provide the kings' reports and available independent estimates; apply advance relief policy and allow an additional imperial response; then meet local food needs as far as available grain allows.
5. Resolve remaining shortages and political consequences and provide the next set of observations and communications.

Policies persist between seasons and remain adjustable. The interface should encourage the player to focus on needed changes while leaving other policies in place. There is no planned general cap on policy changes, though individual actions may have costs or delayed effects where appropriate. The accepted harvest sequence is a working design; the precise resolution order and timing of other individual actions remain to be designed. The cycle should expose meaningful tradeoffs and allow consequences to develop over multiple seasons.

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

### Imperial and local authority over grain

Imperial granaries have both a public purpose and a private political function. Publicly, the throne argues that famine threatens all kingdoms but does not strike them equally, so imperial administration can supersede local interests and direct grain where need is greatest. Control of grain reserves also keeps kingdoms dependent on the throne and is a pillar of imperial power. These purposes can coexist; neither effective relief nor a ruler's motives should be assumed automatically.

The emperor's claimed authority extends to redirecting grain from a kingdom whose own people are in need when need is judged greater elsewhere. Intervention is publicly justified by need, but the throne has considerable discretion over when and how it intervenes. Kings may dispute assessments of need or the fairness of a decision, whether from genuine concern, political calculation, or both.

Kingdoms are **not permitted to establish independent granaries**. The empire publicly justifies the prohibition as preventing kings from withholding grain while others go hungry; attempts to establish such granaries are labeled food-hoarding and severely punished. Severe punishment is the expected response when hoarding is established, but the emperor can grant exceptions or pardons.

Kings nevertheless administer permitted local grain and its distribution, subject to imperial rules and intervention. The boundary between ordinary local stores and prohibited hoarding is deliberately discretionary and political, rather than a settled quantitative threshold. Possession of local grain alone does not establish hoarding. This discretion can support mercy or enforcement, but unequal treatment may also appear to be favoritism.

These are setting and design decisions, not a claim that the current prototype implements independent-granary prohibitions, discretionary enforcement, pardons, or local irrigation authority. The legal procedures, practical limits, investigation and evidence, political consequences, and eventual simulation rules remain to be designed.

For the first version, **taxes come before local food needs**; the emperor can provide relief afterward. This can make taxation contribute to a local food shortfall. The emperor can both set relief policy in advance and respond to harvest reports before local food needs are resolved in a harvest season. The content of reports remains uncertain. The details of relief policies and other resolution steps remain open.

The emperor can set standing funding priorities and respond when a significant shortfall in imperial grain is discovered. Grain already spent and work already completed are not undone. Unfunded commitments have consequences, including possible canal damage if an in-progress project cannot be stabilized. What makes a shortfall significant and whether commitments can be partially fulfilled remain open.

For initial playtesting, there are **two harvests per year**, or six across the 12-season scenario. The scenario begins with a growing season, and the first harvest is in season 2; subsequent harvests occur in seasons 4, 6, 8, 10, and 12. People need food and the emperor can provide relief in every season, including between harvests. Water conditions in both seasons leading up to a harvest affect its size. A severe shortage in one growing season can cause lasting crop damage, so abundant water later need not fully compensate for it. Tax is collected at each harvest, before local food needs are met; regular tax installments are not collected between harvests. The formula and thresholds connecting growing-season water to yield remain open, as does when rate changes take effect.

The user described reports and monitoring as costing money in the ordinary sense, then agreed to start with grain as the common resource. The details of converting grain into services, managing local and imperial stores, transport, and physical accounting have not been designed.

Tax payments are accompanied by a report prepared by the king's administrators. The report can be more or less truthful. For the first slice, the modeled form of tax cheating is **underreporting the harvest**: the king pays the amount implied by the report, rather than openly paying less than that declared amount. The declared amount need not equal the true amount owed when the report is false. A king may underreport for personal gain or because the kingdom is struggling; a bad harvest can also make an honest king look dishonest. The emperor's own administrators and spies provide independent reports, with uncertainty affected by the resources invested in them.

When an investigation provides convincing evidence of underreporting, the emperor decides whether to demand repayment or forgive it; repayment is not automatically demanded. A king can resist or negotiate a repayment demand. This is separate from ordinary harvest collection, where the first slice does not model openly paying less than the amount implied by the king's report. Collecting additional grain may leave the kingdom unable to feed its people. The mechanics of resistance and negotiation, and the edge case of insufficient available grain even to pay the originally reported amount, still need rules.

### Strategic hoarding and loans

Strategic hoarding generally requires tax evasion: kings have expenses and people to feed, so there is only so much they can accumulate by economizing. This is a general relationship, not an absolute rule that every hidden reserve proves evasion. Because grain is both wealth and the game's sole currency, a hoard can feed people in famine, strengthen defenses, bribe officials, or finance loans to other kingdoms.

A loan can help an enemy's enemy and bring a neighbor under the lender's influence. It can also create a blackmail relationship: the lender can withhold future help or threaten to expose the borrower to the throne for incompetent administration or alleged food-hoarding, raising the question of where the grain came from. An allegation is not proof. These motives can coexist; assistance need not be either purely charitable or purely coercive. The rules for loans, repayment, secrecy, discovery, and the influence created by dependence remain to be designed.

### Illustrative harvest-season accounting

The following invented numbers illustrate the flow of resources, not final balance or agreed formulas. An assumed canal allocation of 4, 3, and 3 water units gives the upstream, independent, and downstream kingdoms 4, 3, and 2 units at their fields respectively after one downstream unit is lost to canal deterioration. At two grain measures per unit in this example, actual harvests are 8, 6, and 4.

| Kingdom | Starting grain | Actual harvest | Tax paid | Food needed | Grain left after food |
|---|---:|---:|---:|---:|---:|
| Upstream | 2 | 8 | 1.5 | 6 | 2.5 |
| Independent | 2 | 6 | 1.5 | 5 | 1.5 |
| Downstream | 1 | 4 | 1 | 5 | 0, with a shortfall of 1 |

Assume for this example a 25% tax on reported harvests: the upstream king reports 6 instead of 8 and pays 1.5, while the other reports are accurate. The emperor sees payments and reports, not the hidden truth. An independent estimate of 6–9 does not establish whether the upstream report is false.

Actual imperial reserves start at 8, receive 4 in taxes, and pay 2 for canals, 1 for administration and spies, 1 for the army, and 1 for downstream relief. Storage losses account for another 1, leaving 6; the granary report might instead estimate 5–7. The relief covers the immediate downstream shortfall but reduces imperial reserves. The mechanics of maintenance have not yet been decided.

## 5. Canals and water sharing

The canal system is central to both production and politics. The emperor sets and enforces water-sharing policy, funds maintenance and improvements, and assesses the condition of the system. Canal infrastructure can deteriorate or break down if maintenance is neglected, reducing production in the kingdoms it serves.

Imperial administration is publicly justified as fair provision and arbitration of shared waterways, where one kingdom's use affects others. Control of those waterways is also a pillar of imperial power. The empire administers the shared waterways, while kingdoms manage their own local irrigation. Whether a local project that increases its kingdom's draw from shared water requires imperial approval is ambiguous or disputed; the boundary is not a settled automatic rule. The current prototype does not yet model this division of authority or such approval disputes.

Upstream users have a disproportionate ability to take more than their lawful share. This makes enforcement and independent information valuable. Water can also become a political favor: the emperor may grant a king an unfair share or allow it to happen, potentially harming downstream kingdoms.

Ministers report on canal condition and water sharing. Those reports can be investigated at additional cost. The emperor can also seek to conceal favorable treatment or order a false report, creating political opportunities and risks if other sources or the affected kingdoms contradict it.

The actual geography, network, seasonal water model, and precise relation between water and harvests are open design questions.

The first prototype will have a **small number of named canal repair or improvement projects**. The emperor inherits one project already underway, with other projects available. Work can have **momentum**: a project already in progress may leave the canal in extremely poor condition if abandoned abruptly. A minimum further investment may be needed to stabilize the work, even if the full project cannot continue. How projects, stabilization costs, and the consequences of insufficient grain are modeled remains open; a minimum cannot be paid automatically if the grain is unavailable.

The benefits of canal work are uneven. The upstream king, being closer to the source, generally benefits less from canal work than downstream kings do. Upstream water storage or flood abatement might temper this difference, but the inherent tension in how kings value canal spending should remain. Such additional works are possibilities, not first-slice requirements.

### Investigation approaches

The emperor needs a choice of investigation methods with different costs, visibility, access, and reliability. The following canal investigations are part of the current design direction:

- **Imperial engineering survey:** The emperor funds a proper, overt survey. It cannot be done secretly and produces highly reliable findings, including the ability to distinguish deliberate damage from general decay.
- **Covert spot checks:** Spies discreetly check flow rates to suggest where canals are underperforming. The checks are less reliable and may cost less; with luck, they may uncover evidence of deliberate damage. The powerful king is not automatically alerted, but spies may be discovered and executed under the pretense that they are brigands.
- **King-funded delegation:** The emperor sends a small official delegation and demands that the king pay for a survey witnessed by the delegation. This is relatively inexpensive for the emperor, but alerts the king and gives the king an opportunity to control what the delegates see. They report their observations and whether access was insufficient to assess the canals properly. As an official delegation, they cannot be murdered.

Comparable choices should be available for investigating grain production and tax reports, adapted to the subject rather than assumed to have identical findings. More subtle grain-production deception, such as misrepresenting which species was planted, is a possible later feature.

Exact costs, discovery chances, investigation times, report formats, and how findings become evidence remain open. A low-reliability observation should communicate its limitations rather than present speculation as certainty.

The powerful king's ability to resist or suborn an official delegation, and the emperor's ability to retaliate, should depend on their relative political influence. If the other kings support the powerful king, an attack over obstruction may be very difficult for the emperor. If those kings fear the emperor more than the powerful king, they may strengthen their alliance with the powerful king. The precise mechanics are not yet designed. A proper imperial survey is highly reliable when successfully conducted; resistance may prevent it or create a political confrontation, rather than automatically yielding full access.

### Imperial delegations as political confrontations

The expensive imperial delegation with broad investigative powers is distinct from the cheaper king-funded delegation, where the king can influence access. Kings deeply resent imperial delegations and will protest even their suggestion. Commissioning one is usually considered when the emperor has already decided to move against a king and the other kings are willing to let it happen. Their support is not a formal veto, however: the emperor can proceed despite opposition, at serious political risk. A delegation is invasive and destabilizing and may galvanize the other kings around its target.

The agreed direction is a **separate public threat before commissioning**. The initial threat may be general, but imperial custom requires a clear, public accusation before a delegation can be commissioned. Threatening a delegation is strong saber-rattling: it may be a bluff or can rapidly escalate toward naked aggression. The emperor normally prefers concessions without actually committing to the expensive action, though the threat is not necessarily empty.

The target may try to avert or stop the delegation by offering rapid concessions, publishing evidence of innocence, bribing other kings to protest in solidarity, or making a military display suggesting resistance, which would require an ally. Other kings can protest for different reasons. Negotiation, pressure, and counter-maneuvering on all sides aim for a quick resolution while surrendering as little as possible. Several exchanges can occur within a season, even though the broader process takes time; the exact timing and available actions remain open.

Delay cuts both ways. A targeted king gains time to alter records, prepare defenses, or cultivate allies; the emperor gains time to build a case, gather covert evidence, save grain, intimidate the other kings, or promise them a share of the investigation's spoils. Delay may defuse the confrontation or escalate it. An unchanged general suspicion becomes harder to use persuasively over a long period: other kings may ask why an investigation should begin now. This is a political difficulty, not an automatic legal bar or proof that the underlying suspicion was false.

The emperor selects a specific suspected offense for the commissioned delegation to investigate. A completed delegation that obtains access is **normally conclusive about the material facts it investigates**, and can also discover other irregularities. The emperor may use an unexpected finding against the king even if the original accusation is unproven. Findings are reported to the emperor, who can release evidence publicly or say that only mild corruption was discovered. The investigation can thus develop momentum of its own; its material findings do not automatically settle the political question of treachery.

The emperor can recall a delegation before its findings are delivered, including as part of a negotiated settlement. A prematurely stopped delegation produces only inconclusive but directional findings. It nevertheless incurs the **full financial cost**. Costs can be paid as the investigation proceeds, including from resources seized as illegal or bribes paid by the target to stop the investigation; the emperor generally expects such proceeds to fund it, but they are not guaranteed. If proceeds and the treasury are insufficient, grain must be diverted from other commitments. The consequences if diversion still cannot cover the obligation remain open.

### Secret settlements and public explanations

Concessions to avert or stop a delegation are secret, and the agreement itself is never acknowledged publicly. Publicly, the emperor announces that new evidence has surfaced and further investigation is no longer warranted, preserving the public principle that wrongdoing is always punished. As a simplifying game rule, such an agreement **can never be exposed**: other kings will typically suspect one, but do not know what concessions were made, and the price is never published. Kings may also mistakenly suspect a deal when genuinely exculpatory evidence caused the investigation to be dropped and no agreement existed.

This secrecy rule applies to these settlements; it does not automatically make every other bribe, covert action, or false report undiscoverable. The exact political reactions to a withdrawal, suspected agreement, or imperial explanation remain to be designed. These delegations, negotiations, financing rules, and settlements are not yet implemented in the prototype.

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

The relationships between kings and the emperor, and among the kings themselves, likely need multiple dimensions rather than a single loyalty value. In particular, fear of the emperor and fear of the powerful king can affect which alliance a king chooses. How to represent these ties without making the first slice unnecessarily complex remains an open design question.

For initial development, the agreed direction is an explicit influence model rather than a neural network: distinguish perceptions, update them as events occur, and let kings' personalities shape their decisions. The required dimensions and weights have not been settled. A learned model can be reconsidered later.

### Directional perceptions and concrete ties

Trust and perceived threat should be **distinct and directional**. A can trust B to keep a commitment while fearing B's power, or distrust B without seeing B as a serious threat. B's assessment of A need not match A's assessment of B. Willingness to support another leader in a particular dispute can depend on these perceptions, the leaders' interests and circumstances, and concrete ties; it need not be mutual or reducible to one shared alliance score. Fear can encourage accommodation or resistance depending on context, not always push in one direction.

The preferred starting direction is to represent lasting ties through concrete circumstances, such as a loan, dependence on future help, obligations, or the possibility of exposure, rather than adding a general-purpose bond score. For example, a borrower may tend to support a lender despite limited trust. This fits the expected game, which may have few opportunities for socialization among kings. Concrete ties and coordinated behavior need not make support automatic.

The player remains free to judge and act as emperor. The game may provide an **advisory assessment** of the emperor's trust in a king, but it does not control the player's judgment or choices and should reflect information available to the throne rather than reveal hidden thoughts. The existing distinction between kings' perceptions of imperial ability and willingness to act remains relevant.

### General trust and remembered incidents

The agreed starting model has **one general trust judgment in each direction**, supplemented by memories of significant incidents that inform judgments in relevant situations. It does not start with separate trust scores for every kind of conduct. This can represent A trusting B to honor a defensive promise while expecting B to misrepresent grain, without making trust symmetric.

An incident can affect general trust, judgments in similar situations, or both, depending on the observer and the event. These effects need not agree. For example, A may learn that B underreported a harvest during a famine and interpret it as dishonesty or as a sign that B protects people under pressure. A might respect B's motive while still expecting B to conceal grain in a future crisis.

Kings remember what they **believe** happened and the surrounding circumstances, not necessarily the hidden truth. A situation-specific impression can persist into later, similar situations. An old incident does not lose influence merely because time has passed; later experiences or evidence can change its significance. A king can revise an interpretation when new evidence arrives, but personality and circumstances affect the response, so even convincing evidence does not force an automatic correction.

The exact representation, what makes an incident significant, how a king learns or misinterprets it, and how memories and general trust affect decisions remain open. No scales, weights, update rules, or decision formulas have been specified. This relationship model is not yet implemented in the prototype.

Relative position matters as well as absolute welfare. A king might tolerate a policy that weakens all kings together, but resist one that leaves their own throne weaker relative to their peers, even if they are materially better off than before. Each king's perception of that risk can be shaped by personality and confidence in their ability to outmaneuver rivals. Confidence may be warranted by actual power or may be misplaced, for example by undervaluing a rival's advisors. The simulation should leave room for both rational and mistaken assessments without presuming that fear always leads to the same action.

Kings distinguish the emperor's **perceived ability** to enforce a decree from her **perceived willingness** to do so. Their judgments can draw on their beliefs about the army, resources, other kings' support, past enforcement, and the material or political cost of acting. They update those beliefs from observations and reports, not from privileged access to the simulation's hidden truth. Apparent compliance may strengthen confidence; apparent defiance without visible enforcement may weaken it, even when the emperor is investigating covertly or reports are mistaken. A forceful response can demonstrate resolve while also increasing kings' fears for their own security. Personality and circumstances shape these interpretations; exact dimensions, updates, and formulas remain open.

An illustrative decision: the emperor reduces the powerful upstream king's water allotment and assigns the difference to the downstream king. The independent king's allotment is unchanged. The independent king cares about the stability of the whole situation: if they believe the emperor can manage the tension, they tend to support the emperor. If they believe the upstream king can successfully ignore the decree, they seek to prevent upstream domination and may reduce tax payments to retain grain for their own protection.

Possible responses include strengthening defenses, weakening the upstream king, or allying with the downstream king. An alliance with the upstream king to eliminate the downstream king and divide the spoils is a high-risk, high-reward possibility, unlikely unless other options look dire. Include that alliance and plan abstractly in the first slice, without tactical military control; if it succeeds, the emperor is defeated. It takes time and cannot be completely secret; the details of its mechanics, chances of success, warning signals, and intervention opportunities remain open. The other responses' exact implementation is also not yet specified.

Kings must be able to protest the emperor's actions, and **all protests are public**. Both the presence and the absence of protest convey information to the emperor, although their meaning can depend on the king's motives and circumstances. When a less powerful king is falling under a powerful king's sway, the two tend to protest, or refrain from protesting, together. This is a tendency rather than a guarantee; how protests are delivered and how kings interpret and respond to one another remain to be designed.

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

Value can flow **upward** as bribes to the emperor and **downward** as patronage to kings. A king might seek better water sharing, preferential access to granaries, forgiveness after being caught cheating, general goodwill to call upon later, or action against a rival. Bribes might also be redirected into direct patronage for other kings or indirect, concealed deliveries of grain to a particular kingdom.

The significance of a bribe being off the record is promising but **not decided**. Options discussed include:

- The payment creates a political expectation and potential evidence, but joins ordinary imperial stores.
- It forms a separate unrecorded grain reserve that can fund covert action.
- It does both.

A private gift need not spell out an enforceable bargain: both sides may have expectations, and they may disagree about what was promised. Favoritism and hidden transfers may be politically damaging if discovered. The handling of separate reserves, secrecy, discovery, expectations, and accounting remains open, subject to the specific rule above that agreements to avert or stop an imperial delegation cannot be exposed.

## 10. Letters and commitments

The emperor and kings communicate through letters expressing intentions. Written communications can be shared as evidence, so a clear statement of intention can constrain the sender like a promise. This creates a reason for diplomatic ambiguity.

For the first version, the chosen direction is to **assemble letters from authored statements**, rather than require free-form composition or AI-generated writing. For example, a letter might combine a request, an accusation, and an offer. The exact structure and available statements are not settled.

Statements can carry implications or commitments, but other characters need not reveal their genuine intentions in their correspondence. How promises are represented, interpreted, shared, challenged, and judged—as well as how ambiguity is conveyed—is still to be designed.

An eventual agentic writing system might give verbal expression to the kings' changing motivations and weights. The underlying influence engine need not be agentic, and AI-generated text is not a requirement for the initial prototype.

## 11. Imperial officials

The first slice has a **small, fixed cast of named officials with their own interests**. Possible roles include a canal minister, a granary overseer, and a chief of spies; the final cast remains open. Their personalities and interests can appear in authored text, and their reports may be uncertain or unreliable.

Appointment, dismissal, and a developed system of officials using secrets as leverage are deferred. They are valuable possibilities, but would add a second political system before the central politics among the kings has been tested. If dismissal is added later, an official's knowledge should not simply disappear when they leave office.

## 12. Technology and prototype direction

The chosen starting direction is **TypeScript for both the simulation and a browser-based interface**. The first interface should be simple and text-oriented; artwork, maps, and animation are later additions.

The recommended architecture is to separate the simulation rules from presentation so they can be exercised independently and the interface can evolve. Reproducible random seeds were proposed to help investigate simulation outcomes. Specific libraries, frameworks, persistence, packaging, data formats, and deployment have not been chosen.

The first slice should combine a simplified economy and politics, rather than building grain and canals alone first. It should include the three kings, shared canal, grain and taxes, uncertain reports, and a simplified political response. The draft also includes authored letters, investigations, patronage, pressure, and a path to depose the powerful king; their precise mechanics remain to be specified. More elaborate covert actions can be added incrementally.

The prototype should prioritize the simulation, story foundations, and early character design rather than a polished aesthetic. Authored letters and textual reports can convey the world initially. A later graphical browser interface is compatible with this direction. A later move to a dedicated game engine is also possible, but may require interface work and translation of simulation code.

## 13. Proposed development sequence

This is the working sequence:

1. **Finish the design of the first scenario.** Define the actors, geography, objectives, initial conditions, seasonal decisions, and the information each actor can access.
2. **Specify the simulation rules.** Work out grain flows, water and maintenance, reports and uncertainty, political influence, evidence, and consequences. Decide which concepts are essential for the first playable slice.
3. **Implement and test the simulation separately from the interface.** Use repeatable scenarios to inspect seasonal outcomes, uncertainty, and political tradeoffs.
4. **Add a minimal browser interface.** Present reports, policies, actions, and authored correspondence using text and simple controls.
5. **Playtest and tune the 12-season scenario.** Look for meaningful tradeoffs, understandable uncertainty, plausible character responses, and a challenging but achievable political objective.
6. **Expand later.** Richer characters and writing, artwork, maps and animation, more extensive political and succession systems, and potentially agentic correspondence can follow.

The first experimental simulation and minimal browser interface have been implemented with provisional rules. The full political endgame and several other planned mechanics remain to be developed; see the README for the current boundaries. The remaining sequence and breadth of the first slice are still subject to discussion.

## 14. Open questions for the next session

- **Officials:** Which named officials and report sources belong in the fixed first-slice cast, and how do their interests affect reports?
- **Scenario cast and geography:** What are the three kings' names, personalities, starting circumstances, and exact relationships to the shared canal?
- **Seasonal decisions:** What can the emperor do each season, in what order, and with what limits? When do decisions and reports take effect?
- **Food and resource rules:** How are production, population needs, taxes, reserves, storage losses, maintenance, and resource transfers represented? Which details are essential at first?
- **Imperial and local authority:** How are contested hoarding accusations, evidence, pardons, interventions, and local irrigation projects represented? What practical limits and political consequences should apply?
- **Imperial funding shortfalls:** What makes a shortfall significant enough for a player response? Can commitments be partially fulfilled, and what happens when even the minimum needed to stabilize canal work cannot be funded?
- **Famine and unrest:** How do they weaken the emperor, and how do those effects recover or compound without making famine an automatic immediate loss?
- **Political legitimacy:** How do kings judge evidence, justice, safety, and benefits? How much agreement is necessary for the final outcome, and when is it assessed?
- **Powerful king:** What covert coalition activity occurs over time, what evidence might exist, and how can the emperor slow or decisively end the threat?
- **Influence and agency:** Which motivations are stable character traits, which change over time, and what actions can kings take independently?
- **Relationships:** What makes an incident significant, and how do kings learn, interpret, remember, and revise it? How should general trust, relevant memories, perceived threat, concrete ties, relative power, and interests affect particular decisions and advisory assessments?
- **Reports and investigation:** How are uncertainty and restricted access communicated? What are the costs, timing, detection risks, and evidentiary value of overt surveys, covert checks, and king-funded delegations for canals and grain production?
- **Delegation confrontations:** How do threats, negotiations, evidence, discovery of other irregularities, recall, and within-season timing work in play? What happens if diverted grain still cannot cover the full financial obligation?
- **Covert action:** Which reporting, evidence, rumor, and concealment options belong in the first playable slice, and what risks do they create?
- **Bribes and patronage:** Is there a separate off-record reserve? What expectations do payments create, and how can secret transfers be detected?
- **Letters:** How are authored statements combined, what counts as a commitment, and how can a recipient share or contest a letter?
- **Army:** How does spending affect intimidation and the risks of enforcement, without introducing direct military control?
- **Technical choices:** Which TypeScript tools and browser framework, if any, are appropriate once the mechanics and interface scope are clearer?

## 15. Suggested way to resume

Continue the relationship model by exploring which incidents kings learn and remember, and how those memories inform decisions. Then develop a concrete delegation confrontation and decide which political and information-gathering mechanics to prototype alongside the existing experimental simulation.
