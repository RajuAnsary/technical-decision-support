/**
 * ConditionalLogicEngine - Generates conditional guidance statements
 * Validates: Requirements 3.1, 3.2, 3.3, 7.1, 7.2, 7.3, 7.5
 */
export class ConditionalLogicEngine {
  /**
   * Generate conditional guidance for a set of options
   * @param {import('./types.js').Option[]} options 
   * @param {Object} context - Decision context with constraints
   * @returns {import('./types.js').ConditionalGuidance[]} Conditional guidance statements
   */
  generateGuidance(options, context) {
    const guidance = [];
    
    // Generate guidance based on what each option optimizes for
    for (const option of options) {
      const conditionals = this.createConditionalsForOption(option, options, context);
      guidance.push(...conditionals);
    }
    
    // Add constraint-specific guidance
    if (context.constraints && context.constraints.length > 0) {
      const constraintGuidance = this.generateConstraintGuidance(options, context.constraints);
      guidance.push(...constraintGuidance);
    }
    
    // Ensure no absolute recommendations
    return this.enforceNeutrality(guidance);
  }

  /**
   * Create conditional statements for a specific option
   * @param {import('./types.js').Option} option 
   * @param {import('./types.js').Option[]} allOptions 
   * @param {Object} context 
   * @returns {import('./types.js').ConditionalGuidance[]} Conditionals for this option
   */
  createConditionalsForOption(option, allOptions, context) {
    const conditionals = [];
    
    // Generate conditionals based on what the option optimizes for
    for (const optimization of option.optimizesFor) {
      const condition = this.createConditionFromOptimization(optimization);
      if (condition) {
        conditionals.push({
          condition: `If ${condition} is your top priority`,
          recommendation: `${option.name} would be preferable`,
          reasoning: `This option specifically optimizes for ${optimization.toLowerCase()}`
        });
      }
    }
    
    // Generate avoidance conditionals based on what the option compromises on
    for (const compromise of option.compromisesOn) {
      const condition = this.createConditionFromCompromise(compromise);
      if (condition) {
        conditionals.push({
          condition: `If ${condition} is critical and non-negotiable`,
          recommendation: `you might want to avoid ${option.name}`,
          reasoning: `This option compromises on ${compromise.toLowerCase()}`
        });
      }
    }
    
    return conditionals;
  }

  /**
   * Create a condition statement from an optimization
   * @param {string} optimization 
   * @returns {string|null} Condition statement
   */
  createConditionFromOptimization(optimization) {
    const lower = optimization.toLowerCase();
    
    if (lower.includes('performance') || lower.includes('speed') || lower.includes('fast')) {
      return 'performance and speed';
    } else if (lower.includes('cost') || lower.includes('budget') || lower.includes('cheap')) {
      return 'minimizing costs';
    } else if (lower.includes('simple') || lower.includes('easy')) {
      return 'simplicity and ease of use';
    } else if (lower.includes('scal')) {
      return 'scalability';
    } else if (lower.includes('flexib') || lower.includes('customiz')) {
      return 'flexibility and customization';
    } else if (lower.includes('stable') || lower.includes('mature')) {
      return 'stability and maturity';
    } else if (lower.includes('developer') && lower.includes('experience')) {
      return 'developer experience';
    } else if (lower.includes('ecosystem') || lower.includes('community')) {
      return 'ecosystem support';
    } else if (lower.includes('type') && lower.includes('safety')) {
      return 'type safety';
    } else {
      return optimization.toLowerCase();
    }
  }

  /**
   * Create a condition statement from a compromise
   * @param {string} compromise 
   * @returns {string|null} Condition statement
   */
  createConditionFromCompromise(compromise) {
    const lower = compromise.toLowerCase();
    
    if (lower.includes('performance') || lower.includes('speed')) {
      return 'maximum performance';
    } else if (lower.includes('cost') || lower.includes('expensive')) {
      return 'cost control';
    } else if (lower.includes('complex') || lower.includes('difficult')) {
      return 'simplicity';
    } else if (lower.includes('scal')) {
      return 'unlimited scalability';
    } else if (lower.includes('flexib') || lower.includes('rigid')) {
      return 'maximum flexibility';
    } else if (lower.includes('learning') || lower.includes('curve')) {
      return 'minimal learning curve';
    } else {
      return compromise.toLowerCase();
    }
  }

  /**
   * Generate guidance based on user constraints
   * @param {import('./types.js').Option[]} options 
   * @param {import('./types.js').Constraint[]} constraints 
   * @returns {import('./types.js').ConditionalGuidance[]} Constraint-based guidance
   */
  generateConstraintGuidance(options, constraints) {
    const guidance = [];
    
    for (const constraint of constraints) {
      switch (constraint.type) {
        case 'budget':
          if (constraint.value.toLowerCase().includes('low') || constraint.value.toLowerCase().includes('tight')) {
            guidance.push({
              condition: 'If budget is a primary constraint',
              recommendation: 'prioritize options with lower licensing and operational costs',
              reasoning: 'Budget constraints require careful consideration of total cost of ownership'
            });
          }
          break;
          
        case 'timeline':
          if (constraint.value.toLowerCase().includes('short') || constraint.value.toLowerCase().includes('urgent')) {
            guidance.push({
              condition: 'If timeline is critical',
              recommendation: 'favor options with shorter learning curves and faster setup',
              reasoning: 'Time constraints favor familiar technologies and rapid deployment'
            });
          }
          break;
          
        case 'team_skills':
          if (constraint.value.toLowerCase().includes('beginner') || constraint.value.toLowerCase().includes('junior')) {
            guidance.push({
              condition: 'If team experience is limited',
              recommendation: 'choose options with gentler learning curves and better documentation',
              reasoning: 'Team skill level significantly impacts adoption success'
            });
          }
          break;
          
        case 'scale':
          if (constraint.value.toLowerCase().includes('large') || constraint.value.toLowerCase().includes('high')) {
            guidance.push({
              condition: 'If you expect high scale requirements',
              recommendation: 'prioritize options that optimize for scalability',
              reasoning: 'Scale requirements should drive architectural decisions early'
            });
          }
          break;
      }
    }
    
    return guidance;
  }

  /**
   * Ensure guidance maintains neutrality and avoids absolute recommendations
   * @param {import('./types.js').ConditionalGuidance[]} guidance 
   * @returns {import('./types.js').ConditionalGuidance[]} Neutralized guidance
   */
  enforceNeutrality(guidance) {
    return guidance.map(item => ({
      ...item,
      recommendation: this.neutralizeRecommendation(item.recommendation)
    }));
  }

  /**
   * Remove absolute language from recommendations
   * @param {string} recommendation 
   * @returns {string} Neutralized recommendation
   */
  neutralizeRecommendation(recommendation) {
    return recommendation
      .replace(/\b(best|worst|always|never|must|should)\b/gi, match => {
        switch (match.toLowerCase()) {
          case 'best': return 'preferable';
          case 'worst': return 'less suitable';
          case 'always': return 'typically';
          case 'never': return 'rarely';
          case 'must': return 'would benefit from';
          case 'should': return 'might consider';
          default: return match;
        }
      })
      .replace(/\bis the (right|correct|perfect) choice/gi, 'would be suitable')
      .replace(/\byou need\b/gi, 'you might want')
      .replace(/\byou have to\b/gi, 'you could');
  }

  /**
   * Generate nested conditional logic for complex scenarios
   * @param {import('./types.js').Option[]} options 
   * @param {import('./types.js').Constraint[]} constraints 
   * @returns {import('./types.js').ConditionalGuidance[]} Nested conditionals
   */
  generateNestedConditionals(options, constraints) {
    const nested = [];
    
    // Create nested conditions when multiple constraints apply
    if (constraints.length >= 2) {
      const budgetConstraint = constraints.find(c => c.type === 'budget');
      const timelineConstraint = constraints.find(c => c.type === 'timeline');
      const skillsConstraint = constraints.find(c => c.type === 'team_skills');
      
      if (budgetConstraint && timelineConstraint) {
        nested.push({
          condition: `If both budget and timeline are constrained`,
          recommendation: 'focus on options that minimize both cost and learning curve',
          reasoning: 'Multiple constraints require options that perform well across both dimensions'
        });
      }
      
      if (skillsConstraint && timelineConstraint) {
        nested.push({
          condition: `If team skills are limited AND timeline is tight`,
          recommendation: 'strongly favor familiar technologies over innovative ones',
          reasoning: 'The combination of skill and time constraints amplifies the risk of new technologies'
        });
      }
    }
    
    return nested;
  }
}