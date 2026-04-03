# Anatomy of a Game & Equilibrium

Game theory becomes practical when you can *parse reality into game components*. The goal is not a perfect model; it is a decision-grade map that catches the incentive pivots.

### The Core Components
* **Players:** Decision-making units whose choices materially affect each other’s payoffs.
* **Actions:** Feasible moves available to each player at each decision point.
* **Payoffs:** What players ultimately care about (money, power, reputation, risk).
* **Information:** What players know. Information is not just knowledge; it is a weapon.

---

## The Equilibrium Mindset

Equilibrium is not a moral ideal or a prediction guarantee. It is a **stability claim**: given what everyone expects, no one wants to deviate unilaterally.

A **best response** is an action that maximises your payoff given what you believe others will do. A **Nash equilibrium** is a stable pattern of mutual best responses. 

### The Strategic Sandbox
Explore how Nash Equilibria form below. The engine automatically computes best responses.

<div id="foundations-matrix" class="my-8"></div>
<script>
    window.addEventListener('DOMContentLoaded', () => {
        // Wait for the base template to load the engine script
        if (window.GameMatrixAnalyzer) {
            window.matrices['foundations-matrix'] = new GameMatrixAnalyzer('foundations-matrix', 'pd');
        }
    });
</script>