// 1. Configuration: Shift Definitions & Daily Quotes
const shiftData = [
    { id: "M1", name: "Morning D1", color: "#FF6384", tasks: [{n:"Office (3hrs)", h:3}, {n:"Study 1", h:3}, {n:"Study 2", h:1.5}] },
    { id: "M2", name: "Morning D2", color: "#36A2EB", tasks: [{n:"Office (3hrs)", h:3}, {n:"Study 1", h:3}, {n:"Study 2", h:1.5}] },
    { id: "E3", name: "Evening D3", color: "#FFCE56", tasks: [{n:"Study 1", h:2.5}, {n:"Study 2", h:3.5}, {n:"Office (3hrs)", h:3}] },
    { id: "E4", name: "Evening D4", color: "#4BC0C0", tasks: [{n:"Study 1", h:2.5}, {n:"Study 2", h:3.5}, {n:"Office (3hrs)", h:3}] },
    { id: "N1", name: "Night 1st", color: "#9966FF", tasks: [{n:"Study 1", h:2.5}, {n:"Study 2", h:4.5}, {n:"Office (3hrs)", h:3}] },
    { id: "N2", name: "Night 2nd", color: "#FF9F40", tasks: [{n:"Study 1", h:3}, {n:"Study 2", h:2.5}, {n:"Office (3hrs)", h:3}] },
    { id: "OD", name: "Off Day", color: "#95a5a6", tasks: [{n:"Study 1", h:3}, {n:"Study 2", h:2.5}] },
    { id: "GS", name: "General", color: "#27ae60", tasks: [{n:"Study 1", h:3}, {n:"Study 2", h:3.5}] }
];

const quotes = [
    "The secret of getting ahead is getting started.",
    "Success is the sum of small efforts repeated daily.",
    "Focus on being productive instead of busy.",
    "Your future self will thank you for what you do today."
];

// 2. Global Variables
let pChart, tChart, swInterval, swSec = 0, alarmInt;

// 3. Initialization
window.onload = () => {
    // Set daily quote and date
    document.getElementById('daily-quote').innerText = `"${quotes[new Date().getDay() % quotes.length]}"`;
    document.getElementById('date-display').innerText = new Date().toDateString();
    
    // Set Rota Number Header
    const curRota = localStorage.getItem('rota_num') || 1;
    document.getElementById('rota-display-title').innerText = `Rota ${curRota}: Active`;
    
    renderUI();
    initCharts();
    loadAllData();
    renderHistory(); // Load the history archive
};

// 4. Core UI Rendering
function renderUI() {
    const container = document.getElementById('schedule-container');
    container.innerHTML = shiftData.map((s, idx) => `
        <div class="shift-card ${idx === 0 ? 'focus-now' : ''}" style="border-top-color: ${s.color}">
            <h3 style="color: ${s.color}; margin-top:0">${s.name} ${idx === 0 ? '🎯' : ''}</h3>
            <table>
                ${s.tasks.map(t => `
                    <tr>
                        <td>${t.n}</td>
                        <td>${t.h}h</td>
                        <td style="text-align:right">
                            <input type="checkbox" class="t-check"