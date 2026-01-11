/**
 * OutputFormatter - Formats analysis results into standardized output structure
 * Validates: Requirements 8.1, 8.2, 8.3, 8.4
 */
export class OutputFormatter {
  /**
   * Format the complete analysis into standardized output
   * @param {Object} analysisData - Complete analysis data
   * @returns {import('./types.js').RefereeOutput} Formatted output
   */
  formatResponse(analysisData) {
    const {
      parsedRequest,
      options,
      tradeoffMatrix,
      conditionalGuidance,
      context
    } = analysisData;

    return {
      problemInterpretation: this.formatProblemInterpretation(parsedRequest),
      viableOptions: this.formatViableOptions(options),
      tradeoffMatrix: this.formatTradeoffMatrix(tradeoffMatrix),
      decisionGuidance: this.formatDecisionGuidance(conditionalGuidance),
      realityCheck: this.formatRealityCheck(options, context),
      summary: this.formatSummary(parsedRequest, options, conditionalGuidance)
    };
  }

  /**
   * Format the problem interpretation section
   * @param {Object} parsedRequest 
   * @returns {Object} Problem interpretation section
   */
  formatProblemInterpretation(parsedRequest) {
    return {
      neutralRestatement: parsedRequest.neutralProblem,
      coreDecision: parsedRequest.coreDecision
    };
  }

  /**
   * Format the viable options section
   * @param {import('./types.js').Option[]} options 
   * @returns {import('./types.js').Option[]} Formatted options
   */
  formatViableOptions(options) {
    return options.map(option => ({
      ...option,
      // Ensure consistent formatting
      optimizesFor: option.optimizesFor.map(item => this.capitalizeFirst(item)),
      compromisesOn: option.compromisesOn.map(item => this.capitalizeFirst(item)),
      hiddenCosts: option.hiddenCosts.map(item => this.capitalizeFirst(item)),
      typicalUseCases: option.typicalUseCases.map(item => this.capitalizeFirst(item))
    }));
  }

  /**
   * Format the trade-off matrix section
   * @param {Object} tradeoffMatrix 
   * @returns {Object} Formatted trade-off matrix
   */
  formatTradeoffMatrix(tradeoffMatrix) {
    return {
      dimensions: tradeoffMatrix.dimensions,
      optionComparisons: tradeoffMatrix.optionComparisons.map(comparison => ({
        optionName: comparison.optionName,
        scores: comparison.scores.map(score => ({
          dimension: score.dimension,
          score: score.score,
          note: score.note || ''
        }))
      }))
    };
  }

  /**
   * Format the decision guidance section
   * @param {import('./types.js').ConditionalGuidance[]} conditionalGuidance 
   * @returns {import('./types.js').ConditionalGuidance[]} Formatted guidance
   */
  formatDecisionGuidance(conditionalGuidance) {
    // Group similar conditions and remove duplicates
    const uniqueGuidance = this.deduplicateGuidance(conditionalGuidance);
    
    return uniqueGuidance.map(guidance => ({
      condition: this.capitalizeFirst(guidance.condition),
      recommendation: this.capitalizeFirst(guidance.recommendation),
      reasoning: this.capitalizeFirst(guidance.reasoning)
    }));
  }

  /**
   * Format the reality check section
   * @param {import('./types.js').Option[]} options 
   * @param {Object} context 
   * @returns {Object} Reality check section
   */
  formatRealityCheck(options, context) {
    const commonMistakes = this.generateCommonMistakes(options, context);
    const priorityPitfalls = this.generatePriorityPitfalls(options, context);

    return {
      commonMistakes,
      priorityPitfalls
    };
  }

  /**
   * Generate common mistakes for the given options and context
   * @param {import('./types.js').Option[]} options 
   * @param {Object} context 
   * @returns {string[]} Common mistakes
   */
  generateCommonMistakes(options, context) {
    const mistakes = [];
    
    // Generic mistakes based on option types
    if (options.some(opt => opt.optimizesFor.some(o => o.toLowerCase().includes('performance')))) {
      mistakes.push('Choosing based on performance benchmarks alone without considering real-world usage patterns and maintenance overhead');
    }
    
    if (options.some(opt => opt.optimizesFor.some(o => o.toLowerCase().includes('popular') || o.toLowerCase().includes('trendy')))) {
      mistakes.push('Following technology trends without evaluating fit for specific team skills and project requirements');
    }
    
    // Context-specific mistakes
    if (context.domain === 'database') {
      mistakes.push('Selecting a database based on theoretical performance without considering query patterns and data consistency requirements');
    } else if (context.domain === 'web-development') {
      mistakes.push('Choosing frameworks based on popularity rather than team expertise and project complexity');
    } else if (context.domain === 'cloud-infrastructure') {
      mistakes.push('Focusing only on feature lists while ignoring operational complexity and vendor lock-in implications');
    }
    
    // Constraint-related mistakes
    if (context.constraints && context.constraints.some(c => c.type === 'budget')) {
      mistakes.push('Underestimating total cost of ownership by focusing only on upfront costs while ignoring operational expenses');
    }
    
    return mistakes.slice(0, 2); // Limit to 1-2 mistakes as per requirements
  }

  /**
   * Generate priority pitfalls
   * @param {import('./types.js').Option[]} options 
   * @param {Object} context 
   * @returns {string[]} Priority pitfalls
   */
  generatePriorityPitfalls(options, context) {
    const pitfalls = [];
    
    pitfalls.push('Prioritizing short-term convenience over long-term maintainability often leads to technical debt that becomes expensive to resolve');
    
    if (context.constraints && context.constraints.length > 0) {
      pitfalls.push('Treating all constraints as equally important instead of explicitly ranking them leads to suboptimal compromises across all dimensions');
    } else {
      pitfalls.push('Making decisions without clearly defining priorities results in choices that satisfy no stakeholder completely');
    }
    
    return pitfalls.slice(0, 2);
  }

  /**
   * Format the summary section
   * @param {Object} parsedRequest 
   * @param {import('./types.js').Option[]} options 
   * @param {import('./types.js').ConditionalGuidance[]} conditionalGuidance 
   * @returns {Object} Summary section
   */
  formatSummary(parsedRequest, options, conditionalGuidance) {
    const keyInsight = this.generateKeyInsight(options);
    const decisionFramework = this.generateDecisionFramework(conditionalGuidance);
    
    return {
      keyInsight,
      decisionFramework,
      nextSteps: [
        'Clearly define your priorities across the six key dimensions',
        'Consider your specific constraints and their relative importance',
        'Evaluate each option against your prioritized criteria',
        'Consider running a small proof-of-concept with your top choices'
      ]
    };
  }

  /**
   * Generate key insight from the analysis
   * @param {import('./types.js').Option[]} options 
   * @returns {string} Key insight
   */
  generateKeyInsight(options) {
    const optimizations = options.flatMap(opt => opt.optimizesFor);
    const compromises = options.flatMap(opt => opt.compromisesOn);
    
    if (optimizations.some(o => o.toLowerCase().includes('performance')) && 
        compromises.some(c => c.toLowerCase().includes('complexity'))) {
      return 'This decision involves a fundamental trade-off between performance optimization and system complexity - there is no option that maximizes both.';
    } else if (optimizations.some(o => o.toLowerCase().includes('cost')) && 
               compromises.some(c => c.toLowerCase().includes('features'))) {
      return 'The core trade-off here is between cost efficiency and feature richness - budget constraints will significantly influence the optimal choice.';
    } else {
      return 'Each option represents a different balance of priorities - the right choice depends entirely on which trade-offs align with your specific context and constraints.';
    }
  }

  /**
   * Generate decision framework
   * @param {import('./types.js').ConditionalGuidance[]} conditionalGuidance 
   * @returns {string} Decision framework
   */
  generateDecisionFramework(conditionalGuidance) {
    if (conditionalGuidance.length > 0) {
      return 'Use the conditional guidance above to match your specific priorities and constraints with the most suitable option - no single choice is universally correct.';
    } else {
      return 'Evaluate each option against your specific priorities and constraints to determine which trade-offs are most acceptable for your situation.';
    }
  }

  /**
   * Remove duplicate guidance statements
   * @param {import('./types.js').ConditionalGuidance[]} guidance 
   * @returns {import('./types.js').ConditionalGuidance[]} Deduplicated guidance
   */
  deduplicateGuidance(guidance) {
    const seen = new Set();
    return guidance.filter(item => {
      const key = `${item.condition}:${item.recommendation}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  /**
   * Capitalize the first letter of a string
   * @param {string} str 
   * @returns {string} Capitalized string
   */
  capitalizeFirst(str) {
    if (!str || typeof str !== 'string') return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /**
   * Validate that output maintains neutrality
   * @param {import('./types.js').RefereeOutput} output 
   * @returns {boolean} True if output is neutral
   */
  validateNeutrality(output) {
    const absoluteTerms = ['best', 'worst', 'always', 'never', 'must', 'should', 'perfect', 'ideal'];
    const outputText = JSON.stringify(output).toLowerCase();
    
    return !absoluteTerms.some(term => outputText.includes(term));
  }

  /**
   * Ensure consistent terminology across output
   * @param {import('./types.js').RefereeOutput} output 
   * @returns {import('./types.js').RefereeOutput} Output with consistent terminology
   */
  ensureConsistency(output) {
    // This is a placeholder for terminology consistency checks
    // In a full implementation, this would standardize terms across sections
    return output;
  }
}