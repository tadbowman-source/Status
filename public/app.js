let sessionId = null;
let charts = [];

// File input handler
document.getElementById('fileInput').addEventListener('change', handleFileUpload);

// Enter key handler for prompt input
document.getElementById('promptInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendPrompt();
    }
});

async function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    showLoading();

    try {
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Upload failed');
        }

        sessionId = result.sessionId;
        displayDataPreview(result);
        showChatSection();
        hideLoading();

    } catch (error) {
        hideLoading();
        alert('Error uploading file: ' + error.message);
        console.error(error);
    }
}

function displayDataPreview(data) {
    const previewSection = document.getElementById('dataPreview');
    const rowCountEl = document.getElementById('rowCount');
    const columnCountEl = document.getElementById('columnCount');
    const tableEl = document.getElementById('previewTable');

    rowCountEl.textContent = `${data.rowCount} rows`;
    columnCountEl.textContent = `${data.columns.length} columns`;

    // Create table
    let tableHTML = '<thead><tr>';
    data.columns.forEach(col => {
        tableHTML += `<th>${col}</th>`;
    });
    tableHTML += '</tr></thead><tbody>';

    data.preview.forEach(row => {
        tableHTML += '<tr>';
        data.columns.forEach(col => {
            tableHTML += `<td>${row[col] !== undefined ? row[col] : ''}</td>`;
        });
        tableHTML += '</tr>';
    });
    tableHTML += '</tbody>';

    tableEl.innerHTML = tableHTML;
    previewSection.style.display = 'block';

    // Hide upload section
    document.getElementById('uploadSection').style.display = 'none';
}

function showChatSection() {
    document.getElementById('chatSection').style.display = 'block';
    document.getElementById('promptInput').focus();
}

async function sendPrompt() {
    const promptInput = document.getElementById('promptInput');
    const prompt = promptInput.value.trim();

    if (!prompt || !sessionId) return;

    // Add user message to chat
    addMessage('user', prompt);
    promptInput.value = '';

    // Disable send button
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.disabled = true;
    sendBtn.textContent = 'Generating...';

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                sessionId,
                prompt
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Request failed');
        }

        // Add assistant explanation
        addMessage('assistant', result.explanation);

        // Clear previous charts
        clearCharts();

        // Display explanation box
        displayExplanation(result.explanation);

        // Render charts
        result.charts.forEach((chart, index) => {
            renderChart(chart, index);
        });

        // Scroll to charts
        setTimeout(() => {
            document.getElementById('chartsSection').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);

    } catch (error) {
        addMessage('assistant', '❌ Error: ' + error.message);
        console.error(error);
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Generate Charts';
    }
}

function addMessage(role, content) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${role}`;

    const roleLabel = role === 'user' ? 'You' : 'Claude';
    messageDiv.innerHTML = `
        <div class="message-role">${roleLabel}</div>
        <div class="message-content">${content}</div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function displayExplanation(explanation) {
    const chartsSection = document.getElementById('chartsSection');
    const explanationBox = document.createElement('div');
    explanationBox.className = 'explanation-box';
    explanationBox.innerHTML = `
        <h3>📊 Analysis</h3>
        <p>${explanation}</p>
    `;
    chartsSection.appendChild(explanationBox);
}

function renderChart(chartData, index) {
    const chartsSection = document.getElementById('chartsSection');
    const chartCard = document.createElement('div');
    chartCard.className = 'chart-card';

    const canvasId = `chart-${index}`;
    chartCard.innerHTML = `
        <h3>${chartData.title}</h3>
        <p>${chartData.description}</p>
        <div class="chart-container">
            <canvas id="${canvasId}"></canvas>
        </div>
    `;

    chartsSection.appendChild(chartCard);

    // Create chart
    const ctx = document.getElementById(canvasId).getContext('2d');
    const chart = new Chart(ctx, {
        type: chartData.type,
        data: {
            labels: chartData.data.labels,
            datasets: [{
                label: chartData.yAxis || 'Value',
                data: chartData.data.values,
                backgroundColor: generateColors(chartData.data.values.length, 0.6),
                borderColor: generateColors(chartData.data.values.length, 1),
                borderWidth: 2,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: chartData.type === 'pie' || chartData.type === 'doughnut',
                    position: 'bottom'
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    }
                }
            },
            scales: (chartData.type !== 'pie' && chartData.type !== 'doughnut') ? {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            } : {}
        }
    });

    charts.push(chart);
}

function generateColors(count, alpha = 1) {
    const colors = [
        `rgba(102, 126, 234, ${alpha})`,
        `rgba(118, 75, 162, ${alpha})`,
        `rgba(237, 100, 166, ${alpha})`,
        `rgba(255, 154, 158, ${alpha})`,
        `rgba(250, 208, 196, ${alpha})`,
        `rgba(165, 177, 194, ${alpha})`,
        `rgba(255, 188, 66, ${alpha})`,
        `rgba(72, 219, 251, ${alpha})`,
        `rgba(129, 236, 236, ${alpha})`,
        `rgba(255, 121, 121, ${alpha})`
    ];

    const result = [];
    for (let i = 0; i < count; i++) {
        result.push(colors[i % colors.length]);
    }
    return result;
}

function clearCharts() {
    // Destroy existing Chart.js instances
    charts.forEach(chart => chart.destroy());
    charts = [];

    // Clear the charts section
    document.getElementById('chartsSection').innerHTML = '';
}

function showLoading() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}
