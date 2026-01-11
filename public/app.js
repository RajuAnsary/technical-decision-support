// Frontend JavaScript for The Referee system

const examples = [
    {
        problemStatement: 'Choose a database for a new e-commerce application',
        domain: 'database',
        constraints: [
            { type: 'budget', value: 'moderate' },
            { type: 'scale', value: 'medium to high' }
        ]
    },
    {
        problemStatement: 'Select a frontend framework for a team dashboard',
        domain: 'web-development',
        constraints: [
            { type: 'team_skills', value: 'mixed JavaScript experience' },
            { type: 'timeline', value: '3 months' }
        ]
    },
    {
        problemStatement: 'Decide on cloud infrastructure for a startup',
        domain: 'cloud-infrastructure',
        constraints: [
            { type: 'budget', value: 'low initially, scaling with growth' },
            { type: 'team_skills', value: 'limited DevOps experience' }
        ]
    }
];

// Load example into form
function loadExample(index) {
    const example = examples[index];
    if (!example) return;

    document.getElementById('problemStatement').value = example.problemStatement;
    document.getElementById('domain').value = example.domain;

    // Clear existing constraints
    document.getElementById('budget').value = '';
    document.getElementById('timeline').value = '';
    document.getElementById('teamSkills').value = '';
    document.getElementById('scale').value = '';

    // Set constraints from example
    example.constraints.forEach(constraint => {
        const element = document.getElementById(constraint.type.replace('_', ''));
        if (element) {
            // Try to match the constraint value to available options
            const options = Array.from(element.options);
            const matchingOption = options.find(option => 
                option.value.toLowerCase().includes(constraint.value.toLowerCase()) ||
                constraint.value.toLowerCase().includes(option.value.toLowerCase())
            );
            if (matchingOption) {
                element.value = matchingOption.value;
            }
        }
    });

    // Automatically run the analysis
    analyzeDecision();
}

// Handle form submission
document.getElementById('analysisForm').addEventListener('submit', function(e) {
    e.preventDefault();
    analyzeDecision();
});

async function analyzeDecision() {
    const problemStatement = document.getElementById('problemStatement').value.trim();
    
    if (!problemStatement) {
        alert('Please enter a problem statement');
        return;
    }

    // Show loading
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('results').classList.add('hidden');

    // Collect form data
    const request = {
        problemStatement: problemStatement,
        domain: document.getElementById('domain').value || undefined,
        constraints: []
    };

    // Add constraints if specified
    const constraintFields = ['budget', 'timeline', 'teamSkills', 'scale'];
    constraintFields.forEach(field => {
        const value = document.getElementById(field).value;
        if (value) {
            const type = field === 'teamSkills' ? 'team_skills' : field;
            request.constraints.push({ type, value });
        }
    });

    try {
        // Call the backend API
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(request)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        displayResults(result);
    } catch (error) {
        console.error('Analysis failed:', error);
        displayError(error.message);
    } finally {
        document.getElementById('loading').classList.add('hidden');
    }
}

function displayResults(result) {
    const resultsContent = document.getElementById('resultsContent');
    
    resultsContent.innerHTML = `
        <div class="section">
            <h3>📋 Problem Interpretation</h3>
            <p><strong>Problem:</strong> ${result.problemInterpretation.neutralRestatement}</p>
            <p><strong>Core Decision:</strong> ${result.problemInterpretation.coreDecision}</p>
        </div>

        <div class="section">
            <h3>🎯 Viable Options</h3>
            <div class="options-grid">
                ${result.viableOptions.map((option, index) => `
                    <div class="option-card">
                        <h4>${index + 1}. ${option.name}</h4>
                        <p>${option.description}</p>
                        <div class="option-details">
                            <div class="detail-group">
                                <strong>✅ Optimizes for:</strong>
                                ${option.optimizesFor.join(', ')}
                            </div>
                            <div class="detail-group">
                                <strong>⚠️ Compromises on:</strong>
                                ${option.compromisesOn.join(', ')}
                            </div>
                            <div class="detail-group">
                                <strong>💰 Hidden costs:</strong>
                                ${option.hiddenCosts.join(', ')}
                            </div>
                            <div class="detail-group">
                                <strong>🏢 Typical use cases:</strong>
                                ${option.typicalUseCases.join(', ')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="section">
            <h3>📊 Trade-off Matrix</h3>
            <table class="matrix-table">
                <thead>
                    <tr>
                        <th>Option</th>
                        ${result.tradeoffMatrix.dimensions.map(dim => `<th>${dim}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${result.tradeoffMatrix.optionComparisons.map(comparison => `
                        <tr>
                            <td><strong>${comparison.optionName}</strong></td>
                            ${comparison.scores.map(score => `<td>${score.score}</td>`).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <div class="section">
            <h3>🧭 Decision Guidance</h3>
            <ul class="guidance-list">
                ${result.decisionGuidance.map(guidance => `
                    <li>
                        <strong>${guidance.condition}, ${guidance.recommendation}</strong>
                        <br><small>Reasoning: ${guidance.reasoning}</small>
                    </li>
                `).join('')}
            </ul>
        </div>

        <div class="section">
            <h3>⚡ Reality Check</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
                <div>
                    <h4>Common Mistakes:</h4>
                    <ul>
                        ${result.realityCheck.commonMistakes.map(mistake => `<li>${mistake}</li>`).join('')}
                    </ul>
                </div>
                <div>
                    <h4>Priority Pitfalls:</h4>
                    <ul>
                        ${result.realityCheck.priorityPitfalls.map(pitfall => `<li>${pitfall}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>

        <div class="section">
            <h3>💡 Summary</h3>
            <p><strong>Key Insight:</strong> ${result.summary.keyInsight}</p>
            <p><strong>Decision Framework:</strong> ${result.summary.decisionFramework}</p>
            <h4>Next Steps:</h4>
            <ol>
                ${result.summary.nextSteps.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `;

    document.getElementById('results').classList.remove('hidden');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

function displayError(message) {
    const resultsContent = document.getElementById('resultsContent');
    resultsContent.innerHTML = `
        <div class="section">
            <h3>❌ Analysis Error</h3>
            <p>Sorry, we encountered an error while analyzing your decision:</p>
            <p><strong>${message}</strong></p>
            <p>Please try:</p>
            <ul>
                <li>Simplifying your problem statement</li>
                <li>Checking your constraints</li>
                <li>Trying one of the example scenarios</li>
            </ul>
        </div>
    `;
    document.getElementById('results').classList.remove('hidden');
}