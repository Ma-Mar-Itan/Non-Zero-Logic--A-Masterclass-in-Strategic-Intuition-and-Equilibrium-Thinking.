// src/assets/js/game-engine.js

class GameMatrixAnalyzer {
    constructor(containerId, initialGameId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.loadConfig(initialGameId);
    }

    loadConfig(gameId) {
        this.config = window.GameConfigs[gameId];
        if (!this.config) {
            console.error(`Game config '${gameId}' not found.`);
            return;
        }
        this.render();
    }

    computeEquilibria() {
        const p1Payoffs = [
            [this.config.payoffs[0][0], this.config.payoffs[1][0]], 
            [this.config.payoffs[2][0], this.config.payoffs[3][0]]  
        ];
        const p2Payoffs = [
            [this.config.payoffs[0][1], this.config.payoffs[1][1]], 
            [this.config.payoffs[2][1], this.config.payoffs[3][1]]  
        ];

        let p1Best = [];
        let p2Best = [];

        if(p1Payoffs[0][0] > p1Payoffs[1][0]) p1Best.push(0);
        else if (p1Payoffs[0][0] < p1Payoffs[1][0]) p1Best.push(2);
        else p1Best.push(0, 2);

        if(p1Payoffs[0][1] > p1Payoffs[1][1]) p1Best.push(1);
        else if (p1Payoffs[0][1] < p1Payoffs[1][1]) p1Best.push(3);
        else p1Best.push(1, 3);

        if(p2Payoffs[0][0] > p2Payoffs[0][1]) p2Best.push(0);
        else if (p2Payoffs[0][0] < p2Payoffs[0][1]) p2Best.push(1);
        else p2Best.push(0, 1);

        if(p2Payoffs[1][0] > p2Payoffs[1][1]) p2Best.push(2);
        else if (p2Payoffs[1][0] < p2Payoffs[1][1]) p2Best.push(3);
        else p2Best.push(2, 3);

        let nash = p1Best.filter(val => p2Best.includes(val));

        return { p1Best, p2Best, nash };
    }

    render() {
        const analysis = this.computeEquilibria();
        
        const formatVal = (val, cellIndex, player) => {
            let isBest = (player === 1) ? analysis.p1Best.includes(cellIndex) : analysis.p2Best.includes(cellIndex);
            let colorClass = (player === 1) ? 'text-p1-color' : 'text-p2-color';
            let bestClass = isBest ? (player === 1 ? 'underline decoration-p1-color decoration-2 underline-offset-4 font-bold' : 'underline decoration-p2-color decoration-2 underline-offset-4 font-bold') : '';
            return `<span class="${colorClass} ${bestClass} text-lg mx-1">${val}</span>`;
        };

        let optionsHtml = Object.values(window.GameConfigs).map(g => 
            `<option value="${g.id}" ${this.config.id === g.id ? 'selected' : ''}>${g.title}</option>`
        ).join('');

        let html = `
            <div class="flex flex-col gap-4 bg-sidebar-bg/50 p-6 rounded-xl border border-border-color">
                <div class="flex gap-2 mb-2">
                    <select class="p-2 border border-border-color rounded-lg bg-page-bg text-sm outline-none text-text-main shadow-sm focus:border-accent-secondary transition-colors" 
                            onchange="window.matrices['${this.container.id}'].loadConfig(this.value)">
                        ${optionsHtml}
                    </select>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="w-full border-separate" style="border-spacing: 4px;">
                        <tr>
                            <td class="w-1/6"></td>
                            <td class="w-1/6"></td>
                            <td colspan="2" class="font-bold text-p2-color pb-2 text-center uppercase tracking-wider text-xs">Player 2</td>
                        </tr>
                        <tr>
                            <td></td>
                            <td></td>
                            <td class="font-semibold py-2 bg-page-bg/80 rounded-t text-center text-sm">${this.config.s1}</td>
                            <td class="font-semibold py-2 bg-page-bg/80 rounded-t text-center text-sm">${this.config.s2}</td>
                        </tr>
                        <tr>
                            <td rowspan="2" class="font-bold text-p1-color pr-2 rotate-180 text-center uppercase tracking-wider text-xs" style="writing-mode: vertical-rl;">Player 1</td>
                            <td class="font-semibold px-2 bg-page-bg/80 rounded-l text-center text-sm">${this.config.s1}</td>
                            
                            <td class="p-1">
                                <div class="transition-all duration-200 border rounded-lg bg-sidebar-bg p-4 text-center ${analysis.nash.includes(0) ? 'border-accent-primary border-2 shadow-sm shadow-accent-primary/20' : 'border-border-color hover:border-accent-secondary'}">
                                    ${formatVal(this.config.payoffs[0][0], 0, 1)} , ${formatVal(this.config.payoffs[0][1], 0, 2)}
                                </div>
                            </td>
                            <td class="p-1">
                                <div class="transition-all duration-200 border rounded-lg bg-sidebar-bg p-4 text-center ${analysis.nash.includes(1) ? 'border-accent-primary border-2 shadow-sm shadow-accent-primary/20' : 'border-border-color hover:border-accent-secondary'}">
                                    ${formatVal(this.config.payoffs[1][0], 1, 1)} , ${formatVal(this.config.payoffs[1][1], 1, 2)}
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td class="font-semibold px-2 bg-page-bg/80 rounded-l text-center text-sm">${this.config.s2}</td>
                            <td class="p-1">
                                <div class="transition-all duration-200 border rounded-lg bg-sidebar-bg p-4 text-center ${analysis.nash.includes(2) ? 'border-accent-primary border-2 shadow-sm shadow-accent-primary/20' : 'border-border-color hover:border-accent-secondary'}">
                                    ${formatVal(this.config.payoffs[2][0], 2, 1)} , ${formatVal(this.config.payoffs[2][1], 2, 2)}
                                </div>
                            </td>
                            <td class="p-1">
                                <div class="transition-all duration-200 border rounded-lg bg-sidebar-bg p-4 text-center ${analysis.nash.includes(3) ? 'border-accent-primary border-2 shadow-sm shadow-accent-primary/20' : 'border-border-color hover:border-accent-secondary'}">
                                    ${formatVal(this.config.payoffs[3][0], 3, 1)} , ${formatVal(this.config.payoffs[3][1], 3, 2)}
                                </div>
                            </td>
                        </tr>
                    </table>
                </div>
                
                <div class="text-xs text-text-muted mt-2">
                    <span class="inline-block w-3 h-3 bg-transparent border-2 border-accent-primary rounded mr-1 align-middle shadow-sm shadow-accent-primary/20"></span> 
                    Indicates a Nash Equilibrium (mutual best response).
                </div>
            </div>
        `;

        this.container.innerHTML = html;
    }
}

window.GameMatrixAnalyzer = GameMatrixAnalyzer;
window.matrices = window.matrices || {};