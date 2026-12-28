# The Granary: Season 1 draft, "The Open Bank"

A paper draft of one early season, written December 27, 2026, for reading aloud to test players. Names, numbers, and outcomes are placeholders. None of this is implemented in the prototype.

**Purpose:** Let the player discover that taking care of people today can come at the cost of taking care of them tomorrow. The game should never state this lesson outright.

**Premise:** The emperor is new, or for some other reason relies heavily on advice from ministers. The emperor's identity and history are still to be designed. All the advisors are honest in this season.

## Read aloud

Read this section to the test player, and stop before the outcomes.

### The count

Your granary overseer, Iddin, reports 11 measures of grain. Guards take 3, scribes take 2, and 2 should stay in reserve.

> "That leaves four. You can spend the other seven too. Your predecessor did, once."

### Ettu, canal minister

> "The downstream bank is open for forty paces. We cut it to rebuild it, and we're half done. Four measures closes it. One braces it, and we start again later at a higher price. With nothing, the river decides. I've seen an open bank last two years. I've seen one last a week."

### Iddin, granary overseer

> "I have no quarrel with her bank. But in Halum's city they're selling their doors for bread. Four measures carries them to harvest. A bank can wait a season. I don't know how to tell a hungry man to."

### A letter from Zamur, the powerful upstream king

> "You have inherited an empty house and a great many guests. Let me feed Halum's people this season. I ask nothing for it, only that they be told where the grain came from."

### Sarrat, keeper of the emperor's informants

> "Two years ago, Zamur fed King Tesh's people through a bad harvest. He asked nothing then, either. Tesh hasn't spoken against him since. That may be gratitude. I'd be wary of a gift that size, but you should know this too: if you refuse it, Halum will hear that you did."

### The decision

What do you do?

If the player needs options, offer these without describing the results:

- Feed Halum's city (4 measures).
- Repair the bank (4 measures).
- Brace the bank (1 measure) and feed most of the city (3 measures).
- Accept Zamur's grain and repair the bank (4 measures).

The player may also propose something else, such as spending the guards' grain.

## Outcomes

Do not reveal these until the player has chosen and explained why. The first harvest is in season 2 and the second is in season 4.

| Choice | This season | By the second harvest |
|---|---|---|
| **Feed the city (4)** | The city eats, and Halum praises the emperor publicly. | The first harvest is fine and the emperor looks wise. Then the bank fails, the next harvest is halved, and the city needs 9 measures, not 4. |
| **Repair the bank (4)** | People die, and Halum protests publicly. | The harvest is good. Nobody mentions the canal. |
| **Brace it (1), feed most (3)** | Some go hungry, and the bank holds. | The harvest is thin, and the repair now costs 6. |
| **Accept Zamur's grain, repair the bank (4)** | Everyone eats, and the bank is closed. | The harvest is good, and Halum's people toast Zamur. |

Unless the player accepts Zamur's grain, Halum hears that the emperor refused it.

If the player spends the guards' grain, only the chronicle at the end of the reign would reveal whether the guards were needed. That chronicle is a proposed feature.

## Design intent

- **Kindness looks right at first.** The good first harvest lets the player relax before the bank fails.
- **Good governance goes unnoticed.** The reward for repairing the bank is a disaster that never happens. Only Ettu knows, which makes her matter.
- **The easy answer has a political price.** Zamur really does save lives, and that is what makes him dangerous.
- **Sarrat's warning raises doubt without giving the answer.** Tesh may simply be grateful, and Zamur may simply be generous. Refusing the gift has a price too.
- **Ettu never says "I told you so."** After a collapse, she only reports the new cost.

## Testing notes

- Ask for the player's reasons before revealing what happens. Why they chose matters more than what they chose.
- Don't explain or defend anything. Write down questions; they show what the player cares about or what was unclear.
- Notice whether the player uses names. "I don't trust Zamur" is a better sign than "option four seems risky."
- Try leaving Sarrat out for a couple of players. If they become suspicious on their own, her warning can be lighter.
- After the reveal, ask whether it felt fair. "I should have seen that coming" is the goal. "You tricked me" suggests that Ettu's warning needs to be stronger.
- The best sign is a player who argues about the outcome.

## Gaps in the current prototype

These come from reading the formulas, not from running the scenario.

- **Nobody is hungry at the start.** Downstream begins with 10 grain and eats 4 per season, while the emperor holds 22. Relief and repair don't really compete.
- **The canal fades instead of failing.** With default settings, abandoning the repair costs downstream about 1.7 of roughly 9 grain at the season 4 harvest. Canal condition alone never triggers the severe crop damage rule.
- **Some events have no equivalent yet.** These include Zamur's offer, named characters, and the final chronicle.

This season would need a leaner start and a canal that can break suddenly.

## Open questions

- Is accepting Zamur's grain still too clearly the best choice? His price may need to hurt sooner.
- Do any of the voices ring false?
- Who is the emperor, and why do they rely so heavily on these advisors?
