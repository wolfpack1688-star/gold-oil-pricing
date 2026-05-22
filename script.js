// Sample data for demonstration
const generatePriceData = (basePrice, volatility = 0.03) => {
    const data = [];
    let price = basePrice;
    
    for (let i = 29; i >= 0; i--) {
        // Simulate price movement
        const change = (Math.random() - 0.5) * volatility * price;
        price += change;
        price = Math.max(price * 0.8, price); // Prevent price from going too low
        data.push(parseFloat(price.toFixed(2)));
    }
    
    return data;
};

// Generate 30-day data
const goldData = generatePriceData(2032, 0.02);
const oilData = generatePriceData(80, 0.04);

// Generate dates for last 30 days
const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    
    return dates;
};

const dates = generateDates();

// Chart configuration
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            labels: {
                font: { size: 12 },
                usePointStyle: true,
            }
        }
    },
    scales: {
        y: {
            beginAtZero: false,
            grid: {
                color: 'rgba(0, 0, 0, 0.05)',
            }
        },
        x: {
            grid: {
                display: false,
            }
        }
    }
};

// Gold Chart
const goldCtx = document.getElementById('goldChart').getContext('2d');
const goldChart = new Chart(goldCtx, {
    type: 'line',
    data: {
        labels: dates,
        datasets: [{
            label: 'Gold Price (USD/oz)',
            data: goldData,
            borderColor: '#FFD700',
            backgroundColor: 'rgba(255, 215, 0, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#FFD700',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 3,
            pointHoverRadius: 6,
            hoverBackgroundColor: 'rgba(255, 215, 0, 0.2)',
        }]
    },
    options: {
        ...chartDefaults,
        plugins: {
            ...chartDefaults.plugins,
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 13 },
                bodyFont: { size: 12 },
                callbacks: {
                    label: function(context) {
                        return '$' + context.parsed.y.toFixed(2);
                    }
                }
            }
        }
    }
});

// Oil Chart
const oilCtx = document.getElementById('oilChart').getContext('2d');
const oilChart = new Chart(oilCtx, {
    type: 'line',
    data: {
        labels: dates,
        datasets: [{
            label: 'Crude Oil Price (USD/barrel)',
            data: oilData,
            borderColor: '#2c3e50',
            backgroundColor: 'rgba(44, 62, 80, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2c3e50',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 3,
            pointHoverRadius: 6,
            hoverBackgroundColor: 'rgba(44, 62, 80, 0.2)',
        }]
    },
    options: {
        ...chartDefaults,
        plugins: {
            ...chartDefaults.plugins,
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 13 },
                bodyFont: { size: 12 },
                callbacks: {
                    label: function(context) {
                        return '$' + context.parsed.y.toFixed(2);
                    }
                }
            }
        }
    }
});

// Comparison Chart (Indexed to 100)
const indexedGold = goldData.map(price => (price / goldData[0]) * 100);
const indexedOil = oilData.map(price => (price / oilData[0]) * 100);

const comparisonCtx = document.getElementById('comparisonChart').getContext('2d');
const comparisonChart = new Chart(comparisonCtx, {
    type: 'line',
    data: {
        labels: dates,
        datasets: [
            {
                label: 'Gold (Indexed)',
                data: indexedGold,
                borderColor: '#FFD700',
                backgroundColor: 'rgba(255, 215, 0, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#FFD700',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 6,
            },
            {
                label: 'Oil (Indexed)',
                data: indexedOil,
                borderColor: '#2c3e50',
                backgroundColor: 'rgba(44, 62, 80, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2c3e50',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 6,
            }
        ]
    },
    options: {
        ...chartDefaults,
        plugins: {
            ...chartDefaults.plugins,
            legend: {
                ...chartDefaults.plugins.legend,
                display: true,
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 13 },
                bodyFont: { size: 12 },
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ': ' + context.parsed.y.toFixed(2);
                    }
                }
            }
        },
        scales: {
            ...chartDefaults.scales,
            y: {
                ...chartDefaults.scales.y,
                title: {
                    display: true,
                    text: 'Index (Base = 100)'
                }
            }
        }
    }
});

// Update current prices and changes
function updatePrices() {
    const currentGold = goldData[goldData.length - 1];
    const currentOil = oilData[oilData.length - 1];
    const previousGold = goldData[goldData.length - 2];
    const previousOil = oilData[oilData.length - 2];
    
    const goldChange = currentGold - previousGold;
    const goldChangePercent = ((goldChange / previousGold) * 100).toFixed(2);
    const oilChange = currentOil - previousOil;
    const oilChangePercent = ((oilChange / previousOil) * 100).toFixed(2);
    
    // Update gold price
    document.getElementById('goldPrice').textContent = '$' + currentGold.toFixed(2);
    const goldChangeEl = document.getElementById('goldChange');
    const goldChangeClass = goldChange >= 0 ? 'positive' : 'negative';
    const goldArrow = goldChange >= 0 ? '↑' : '↓';
    goldChangeEl.innerHTML = `<span>${goldArrow}</span> ${goldChange >= 0 ? '+' : ''}$${goldChange.toFixed(2)} (${goldChangePercent}%)`;
    goldChangeEl.className = `change ${goldChangeClass}`;
    
    // Update oil price
    document.getElementById('oilPrice').textContent = '$' + currentOil.toFixed(2);
    const oilChangeEl = document.getElementById('oilChange');
    const oilChangeClass = oilChange >= 0 ? 'positive' : 'negative';
    const oilArrow = oilChange >= 0 ? '↑' : '↓';
    oilChangeEl.innerHTML = `<span>${oilArrow}</span> ${oilChange >= 0 ? '+' : ''}$${oilChange.toFixed(2)} (${oilChangePercent}%)`;
    oilChangeEl.className = `change ${oilChangeClass}`;
    
    // Update timestamp
    document.getElementById('timestamp').textContent = new Date().toLocaleString();
}

// Initialize
updatePrices();

// Simulate real-time updates
setInterval(() => {
    // Add new data point
    const newGold = goldData[goldData.length - 1] * (1 + (Math.random() - 0.5) * 0.01);
    const newOil = oilData[oilData.length - 1] * (1 + (Math.random() - 0.5) * 0.015);
    
    goldData.push(parseFloat(newGold.toFixed(2)));
    oilData.push(parseFloat(newOil.toFixed(2)));
    
    // Remove oldest data point if more than 30 days
    if (goldData.length > 30) {
        goldData.shift();
        oilData.shift();
        dates.shift();
    }
    
    // Update indexed data
    const indexedGoldNew = goldData.map(price => (price / goldData[0]) * 100);
    const indexedOilNew = oilData.map(price => (price / oilData[0]) * 100);
    
    // Update charts
    goldChart.data.datasets[0].data = goldData;
    oilChart.data.datasets[0].data = oilData;
    comparisonChart.data.datasets[0].data = indexedGoldNew;
    comparisonChart.data.datasets[1].data = indexedOilNew;
    
    goldChart.update('none');
    oilChart.update('none');
    comparisonChart.update('none');
    
    updatePrices();
}, 5000); // Update every 5 seconds