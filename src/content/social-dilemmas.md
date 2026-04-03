# Social Dilemmas & Cooperation

This part is the moral core of game theory: individually rational behaviour can create collectively disastrous outcomes—and the escape routes are not sermons but incentive structures: repetition, monitoring, reputation, and enforceable rules.

## The Prisoner’s Dilemma

The dilemma is not that people are evil; it is that incentives reward unilateral betrayal more than mutual trust. Individual rationality leads to a collectively worse outcome.

<div id="pd-matrix" class="my-8"></div>

## The Stag Hunt (Coordination)

Unlike the Prisoner's Dilemma, some games require trust for mutual benefit, but have multiple stable outcomes. Two hunters can choose to hunt a Stag (high payoff) or a Hare (low payoff). Hunting a Stag requires cooperation. 

Notice in the interactive matrix below how both (Stag, Stag) and (Hare, Hare) become Nash Equilibria. Without trust, people default to the safer, lower-yield outcome (Hare).

<div id="stag-matrix" class="my-8"></div>

<script>
    window.addEventListener('DOMContentLoaded', () => {
        if (window.GameMatrixAnalyzer) {
            window.matrices['pd-matrix'] = new GameMatrixAnalyzer('pd-matrix', 'pd');
            window.matrices['stag-matrix'] = new GameMatrixAnalyzer('stag-matrix', 'stag');
        }
    });
</script>