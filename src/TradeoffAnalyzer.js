/**
 * TradeoffAnalyzer - Analyzes options across standardized dimensions
 * Validates: Requirements 4.1, 4.2, 4.3, 4.4
 */
export class TradeoffAnalyzer {
  constructor() {
    // Standardized dimensions for comparison
    this.dimensions = [
      'Cost',
      'Complexity', 
      'Scalability',
      'Flexibility',
      'Long-term maintenance',
      'Learning curve'
    ];
  }

  /**
   * Analyze a single option across all dimensions
   * @param {import('./types.js').Option} option 
   * @param {Object} context - Decision context
   * @returns {import('./types.js').DimensionScore[]} Dimension scores
   */
  analyzeOption(option, context) {
    const scores = [];
    
    for (const dimension of this.dimensions) {
      const score = this.scoreDimension(option, dimension, context);
      scores.push({
        dimension,
        score: score.level,
        note: score.reasoning
      });
    }
    
    return scores;
  }

  /**
   * Score an option on a specific dimension
   * @param {import('./types.js').Option} option 
   * @param {string} dimension 
   * @param {Object} context 
   * @returns {Object} Score with level and reasoning
   */
  scoreDimension(option, dimension, context) {
    const optimizes = option.optimizesFor.map(o => o.toLowerCase());
    const compromises = option.compromisesOn.map(c => c.toLowerCase());
    const hiddenCosts = option.hiddenCosts.map(h => h.toLowerCase());
    
    switch (dimension) {
      case 'Cost':
        return this.scoreCost(optimizes, compromises, hiddenCosts);
      
      case 'Complexity':
        return this.scoreComplexity(optimizes, compromises, hiddenCosts);
      
      case 'Scalability':
        return this.scoreScalability(optimizes, compromises, hiddenCosts);
      
      case 'Flexibility':
        return this.scoreFlexibility(optimizes, compromises, hiddenCosts);
      
      case 'Long-term maintenance':
        return this.scoreMaintenance(optimizes, compromises, hiddenCosts);
      
      case 'Learning curve':
        return this.scoreLearningCurve(optimizes, compromises, hiddenCosts);
      
      default:
        return { level: 'Medium', reasoning: 'Standard assessment' };
    }
  }

  scoreCost(optimizes, compromises, hiddenCosts) {
    // Check for cost-related keywords
    const costKeywords = ['cost', 'budget', 'expensive', 'cheap', 'licensing', 'enterprise'];
    const hasCostOptimization = optimizes.some(o => costKeywords.some(k => o.includes(k)));
    const hasCostCompromise = compromises.some(c => costKeywords.some(k => c.includes(k)));
    const hasHiddenCosts = hiddenCosts.some(h => costKeywords.some(k => h.includes(k)));
    
    if (hasCostOptimization || optimizes.some(o => o.includes('open source') || o.includes('free'))) {
      return { level: 'Low', reasoning: 'Optimized for cost-effectiveness' };
    } else if (hasHiddenCosts || hasCostCompromise) {
      return { level: 'High', reasoning: 'Has significant cost implications' };
    } else {
      return { level: 'Medium', reasoning: 'Standard cost profile' };
    }
  }

  scoreComplexity(optimizes, compromises, hiddenCosts) {
    const complexityKeywords = ['complex', 'simple', 'easy', 'difficult', 'boilerplate', 'setup'];
    const hasSimplicity = optimizes.some(o => 
      o.includes('simple') || o.includes('easy') || o.includes('straightforward')
    );
    const hasComplexity = compromises.some(c => 
      c.includes('complex') || c.includes('difficult') || c.includes('learning')
    ) || hiddenCosts.some(h => h.includes('complex') || h.includes('overhead'));
    
    if (hasSimplicity) {
      return { level: 'Low', reasoning: 'Designed for simplicity' };
    } else if (hasComplexity) {
      return { level: 'High', reasoning: 'Involves significant complexity' };
    } else {
      return { level: 'Medium', reasoning: 'Moderate complexity level' };
    }
  }

  scoreScalability(optimizes, compromises, hiddenCosts) {
    const scalabilityKeywords = ['scal', 'performance', 'throughput', 'load'];
    const hasScalability = optimizes.some(o => scalabilityKeywords.some(k => o.includes(k)));
    const lacksScalability = compromises.some(c => scalabilityKeywords.some(k => c.includes(k)));
    
    if (hasScalability) {
      return { level: 'High', reasoning: 'Built for scalability' };
    } else if (lacksScalability) {
      return { level: 'Low', reasoning: 'Limited scalability options' };
    } else {
      return { level: 'Medium', reasoning: 'Standard scalability characteristics' };
    }
  }

  scoreFlexibility(optimizes, compromises, hiddenCosts) {
    const flexibilityKeywords = ['flexib', 'customiz', 'configur', 'adapt', 'extensib'];
    const hasFlexibility = optimizes.some(o => flexibilityKeywords.some(k => o.includes(k)));
    const lacksFlexibility = compromises.some(c => 
      c.includes('rigid') || c.includes('limited') || c.includes('constrained')
    );
    
    if (hasFlexibility) {
      return { level: 'High', reasoning: 'Highly flexible and adaptable' };
    } else if (lacksFlexibility) {
      return { level: 'Low', reasoning: 'Limited flexibility' };
    } else {
      return { level: 'Medium', reasoning: 'Moderate flexibility' };
    }
  }

  scoreMaintenance(optimizes, compromises, hiddenCosts) {
    const maintenanceKeywords = ['maintain', 'support', 'update', 'legacy', 'stable'];
    const hasGoodMaintenance = optimizes.some(o => 
      o.includes('stable') || o.includes('mature') || o.includes('support')
    );
    const hasPoorMaintenance = compromises.some(c => 
      c.includes('maintenance') || c.includes('update')
    ) || hiddenCosts.some(h => h.includes('maintenance') || h.includes('technical debt'));
    
    if (hasGoodMaintenance) {
      return { level: 'Low', reasoning: 'Low maintenance overhead' };
    } else if (hasPoorMaintenance) {
      return { level: 'High', reasoning: 'High maintenance requirements' };
    } else {
      return { level: 'Medium', reasoning: 'Standard maintenance needs' };
    }
  }

  scoreLearningCurve(optimizes, compromises, hiddenCosts) {
    const learningKeywords = ['learn', 'familiar', 'easy', 'difficult', 'experience'];
    const hasEasyLearning = optimizes.some(o => 
      o.includes('familiar') || o.includes('easy') || o.includes('gentle')
    );
    const hasDifficultLearning = compromises.some(c => 
      c.includes('learning') || c.includes('curve') || c.includes('complex')
    ) || hiddenCosts.some(h => h.includes('learning') || h.includes('training'));
    
    if (hasEasyLearning) {
      return { level: 'Low', reasoning: 'Easy to learn and adopt' };
    } else if (hasDifficultLearning) {
      return { level: 'High', reasoning: 'Steep learning curve' };
    } else {
      return { level: 'Medium', reasoning: 'Moderate learning requirements' };
    }
  }

  /**
   * Generate a comparison matrix for all options
   * @param {import('./types.js').Option[]} options 
   * @param {Object} context 
   * @returns {Object} Comparison matrix
   */
  generateMatrix(options, context) {
    const optionComparisons = options.map(option => ({
      optionName: option.name,
      scores: this.analyzeOption(option, context)
    }));

    return {
      dimensions: this.dimensions,
      optionComparisons
    };
  }

  /**
   * Ensure options have different trade-off profiles
   * @param {import('./types.js').Option[]} options 
   * @param {Object} context 
   * @returns {boolean} True if options show meaningful differences
   */
  validateTradeoffDifferences(options, context) {
    if (options.length < 2) return false;
    
    const matrices = options.map(option => this.analyzeOption(option, context));
    
    // Check that options have different scores across dimensions
    for (let dim = 0; dim < this.dimensions.length; dim++) {
      const scoresForDimension = matrices.map(matrix => matrix[dim].score);
      const uniqueScores = new Set(scoresForDimension);
      
      // If all options have the same score for any dimension, they're not differentiated enough
      if (uniqueScores.size === 1 && options.length > 1) {
        continue; // This dimension doesn't differentiate, check others
      }
      
      // If we find at least one dimension with different scores, options are differentiated
      if (uniqueScores.size > 1) {
        return true;
      }
    }
    
    return false; // No dimensions show meaningful differences
  }
}