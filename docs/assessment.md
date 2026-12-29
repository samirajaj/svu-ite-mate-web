# ITE exam target

The calculator estimates the written exam mark that reaches a raw course score of 60. It is for ordinary ITE courses with a coursework aggregate and a written exam, both entered on a 100-point scale. It does not cover projects, exceptional assessments or older plans with a different threshold.

## Evidence and limits

Reviewed 2026-12-29. The [Arabic program summary](https://svuonline.org/ar/program/ite) and [English summary](https://svuonline.org/en/program/ite) set the pass threshold at 60, coursework at no more than 30% and the exam at no less than 70%. Articles 13 and 18 of the [November 2019 ITE regulations](https://svuonline.org/sites/default/files/اللائحة%20الداخلية%20الإجازة%20في%20الهندسة%20المعلوماتية.pdf#page=27) distinguish entrants from fall 2018 from earlier cohorts. A term code cannot identify a student's regulation.

Article 32 of the [general regulations](https://svuonline.org/sites/default/files/decisions/اللائحة%20الداخلية%20للجامعة%20م.pdf#page=8) sets a floor of 40% for each component. Articles 36 and 37 describe grade precision and rounding. The calculator targets the full raw threshold without relying on course rounding, assistance or any exception. A mark under the component floor blocks the estimate.

The initial 30/70 split is a visible, editable example. The user should check the syllabus and supply the combined coursework mark if there are several assignments. No mapping from a course code to a weight is assumed.

## Arithmetic

With coursework mark C and its weight W in percent, the minimum exam target is `max(40, (6000 − C × W) / (100 − W))`. The implementation uses integer hundredths for both inputs and rounds the final target up to the next hundredth when necessary. At 80 and 30%, the target is 51.43, or 52 if the exam awards whole points. No grade enters the address bar, server storage or analytics.
