// src/assets/js/game-configs.js

const GameConfigs = {
    'pd': {
        id: 'pd',
        title: "Prisoner's Dilemma",
        s1: 'Cooperate', 
        s2: 'Defect', 
        payoffs: [[2,2], [0,3], [3,0], [1,1]]
    },
    'stag': {
        id: 'stag',
        title: "Stag Hunt",
        s1: 'Hunt Stag', 
        s2: 'Hunt Hare', 
        payoffs: [[4,4], [0,2], [2,0], [2,2]]
    },
    'chicken': {
        id: 'chicken',
        title: "Game of Chicken",
        s1: 'Swerve', 
        s2: 'Straight', 
        payoffs: [[2,2], [1,3], [3,1], [0,0]]
    },
    'matching_pennies': {
        id: 'matching_pennies',
        title: "Matching Pennies (Zero-Sum)",
        s1: 'Heads',
        s2: 'Tails',
        payoffs: [[1,-1], [-1,1], [-1,1], [1,-1]]
    }
};

// Export for use (if using a bundler), or attach to window for simple script inclusion
window.GameConfigs = GameConfigs;