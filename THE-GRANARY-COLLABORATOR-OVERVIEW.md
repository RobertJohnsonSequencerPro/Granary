# The Granary

## The game

The Granary is a planned single-player strategy game about governing a fictional empire inspired by ancient Mesopotamia. The player is the emperor, responsible for protecting the population from famine while managing the ambitions and alliances of regional kings.

The game combines two connected challenges:

- **Governance:** collect taxes, maintain canals, allocate water, store grain, and decide when to release food.
- **Politics:** cultivate allies, investigate and intimidate kings, manage officials, and prevent a rival coalition from constraining the imperial throne.

Longer term, character writing and artwork are intended to provide the emotional and aesthetic appeal; the intellectual appeal comes from the problems of administration and power.

## Imperial power and local rule

Imperial control of shared waterways is publicly justified as fair arbitration among kingdoms whose water use affects one another. The empire administers those waterways; kings manage local irrigation. Whether local projects that increase a kingdom's draw from shared water require imperial approval is disputed. Control of water is also a source of imperial power.

Imperial granaries similarly allow grain to be directed to the most acute need across the empire, even when the contributing kingdom also faces hunger. Kings administer permitted local grain, subject to imperial rules and intervention. Independent kingdom granaries are forbidden: the official justification is to prevent kings from withholding grain while others go hungry. What counts as illegal hoarding is politically discretionary. Severe punishment is expected, though the emperor can grant exceptions or pardons. Control of grain makes kingdoms dependent on the throne, creating tension between public welfare and imperial power.

These are design decisions; their enforcement, political consequences, and local irrigation are not yet modeled in the prototype.

## The first scenario

The initial target is a small, 12-season scenario, starting with three kings to test whether that provides enough political complexity. One exceptionally powerful king has accumulated enough influence that other kings may follow their lead. The emperor's decisive objective is to depose that king, dispossess the heirs, and divide the lands among other kings. Severely weakening the king can also earn a partial win.

Force alone is not enough. The other kings must believe their own thrones and people are more secure and that the deposed king had it coming. An act that looks like naked aggression could instead inspire rebellion. Meanwhile, famine weakens the emperor and makes political consolidation harder.

The kings also pursue their own security. In the first scenario, the powerful king and another king can attempt a high-risk plot to eliminate the third and divide the spoils. Such a plot takes time and cannot remain entirely secret; if it succeeds, the emperor loses. This is represented politically and abstractly, not as a tactical battle.

Each season, the emperor receives reports and counsel, sets policy, allocates resources, and deals with political developments. Policies persist until changed, so the player can focus on the decisions that need attention. The initial design has two harvests a year, with taxes collected at harvest before local food needs; the emperor can provide relief afterward. Grain is the planned common resource for the prototype, so feeding people, maintaining infrastructure, gathering intelligence, and supporting the army all compete for limited supplies.

## Information is power

Reports about the world are uncertain. A king can underreport a harvest to reduce tax payments, but a king who appears to be cheating may actually have had a bad harvest. Missing grain may be stolen or spoiled. Upstream kingdoms may take more than their share of water. Audits and spies can improve the emperor's information, but they cost resources and do not guarantee certainty.

Strategic hoarding generally depends on tax evasion and gives a king resources not only to feed people, but also to strengthen defenses, bribe officials, or lend to other kingdoms. A loan can help a neighbor while creating influence or blackmail leverage.

Investigations involve choices as well: an overt imperial delegation is powerful but conspicuous, costly, and politically destabilizing; covert checks are less reliable and can endanger spies; and a king-funded survey witnessed by an official delegation is cheaper for the emperor but lets the king influence access. A public threat precedes an imperial delegation, and commissioning requires a clear public accusation. A completed delegation with access is normally conclusive about the material facts investigated and may uncover other irregularities. The emperor receives its findings privately and can choose what to disclose.

The emperor can recall a delegation, but must still bear its full cost; an incomplete investigation yields only inconclusive, directional findings. Seized resources or bribes may help pay, but shortfalls divert grain from other commitments. Secret concessions can avert or stop an investigation: publicly, the emperor announces that new evidence makes further investigation unnecessary. As a simplifying rule, such agreements cannot be exposed, although other kings typically suspect a deal and may even suspect one when none was made.

Canal work includes a small number of named projects. An interrupted repair or improvement may need further spending just to stabilize it. Its benefits can be uneven: downstream kingdoms generally depend more on canal work than the upstream king, adding political tension to spending decisions.

The emperor can also influence what others are told. Ministers may publish reports on canals and granaries; these can be selectively disclosed or falsified. Bribes, secret transfers, rumors, genuine evidence, and fabricated evidence are all ideas under consideration. A convincing narrative can create support, but deception may later be exposed.

Kings have their own interests and beliefs, and can publicly protest imperial actions; both protest and silence can give the emperor information. Trust and perceived threat are distinct and directional: one king may trust an ally who does not trust them in return. The starting design combines general trust with remembered incidents relevant to particular situations. Kings can misinterpret events or respond differently to new evidence, and memories do not fade simply with time. Concrete ties such as loans can influence cooperation without a general bond score; the exact calculations remain open. A small number of named imperial officials will have interests of their own as well. Letters between rulers are especially consequential: written statements can be shared as evidence and may constrain the sender like promises.

## Development direction

An initial **text-oriented browser prototype using TypeScript** combines a simplified grain-and-canal economy with basic political reactions. The simulation is separated from its interface. Delegation confrontations, the relationship model described above, the full political endgame, and letters are not implemented yet; the plan is for players to assemble letters from authored statements rather than rely on AI-generated writing. The initial focus is a compelling simulation and the foundations of the story and characters, not polished visuals. Officials are planned as a fixed cast initially; appointments, dismissals, and officials' leverage over the emperor are deferred.

Maps, animation, richer writing, and potentially agentic character communications are later possibilities. The army exists as a source of implied force and intimidation, but direct military control is not planned for early versions.

This design is still exploratory. The exact rules, characters, geography, political actions, and outcome thresholds are not yet finalized.
