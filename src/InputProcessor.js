/**
 * InputProcessor - Handles parsing and neutralizing problem statements
 * Validates: Requirements 5.1, 5.2, 5.3
 */
export class InputProcessor {
  /**
   * Parse a user request into a neutral problem statement
   * @param {import('./types.js').UserRequest} request 
   * @returns {Object} Parsed request with neutral problem and core decision
   */
  parseRequest(request) {
    const neutralProblem = this.neutralizeProblem(request.problemStatement);
    const coreDecision = this.extractCoreDecision(request.problemStatement);
    
    return {
      neutralProblem,
      coreDecision,
      originalProblem: request.problemStatement,
      domain: request.domain || this.inferDomain(request.problemStatement),
      constraints: request.constraints || []
    };
  }

  /**
   * Remove biased language and assumptions from problem statement
   * @param {string} problemStatement 
   * @returns {string} Neutralized problem statement
   */
  neutralizeProblem(problemStatement) {
    // Remove biased terms that imply preferences
    let neutral = problemStatement
      .replace(/\b(best|worst|optimal|perfect|ideal)\b/gi, 'suitable')
      .replace(/\b(should|must|need to)\b/gi, 'want to')
      .replace(/\b(obviously|clearly|definitely)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    // Ensure neutral framing
    if (!neutral.toLowerCase().includes('choose') && !neutral.toLowerCase().includes('select')) {
      neutral = `Choose an approach for: ${neutral}`;
    }

    return neutral;
  }

  /**
   * Extract the core decision being made
   * @param {string} problemStatement 
   * @returns {string} Core decision statement
   */
  extractCoreDecision(problemStatement) {
    // Look for decision keywords
    const decisionKeywords = [
      'choose', 'select', 'pick', 'decide', 'technology', 'framework', 
      'architecture', 'approach', 'solution', 'tool', 'platform'
    ];

    const lower = problemStatement.toLowerCase();
    
    if (lower.includes('database')) {
      return 'Selecting a database technology';
    } else if (lower.includes('framework') || lower.includes('library')) {
      return 'Choosing a development framework or library';
    } else if (lower.includes('architecture')) {
      return 'Deciding on system architecture';
    } else if (lower.includes('deployment') || lower.includes('hosting')) {
      return 'Selecting a deployment or hosting approach';
    } else if (lower.includes('testing')) {
      return 'Choosing a testing strategy';
    } else {
      return 'Making a technical implementation decision';
    }
  }

  /**
   * Infer the technical domain from the problem statement
   * @param {string} problemStatement 
   * @returns {string} Inferred domain
   */
  inferDomain(problemStatement) {
    const lower = problemStatement.toLowerCase();
    
    if (lower.includes('web') || lower.includes('frontend') || lower.includes('react') || lower.includes('vue')) {
      return 'web-development';
    } else if (lower.includes('database') || lower.includes('sql') || lower.includes('nosql')) {
      return 'database';
    } else if (lower.includes('cloud') || lower.includes('aws') || lower.includes('azure')) {
      return 'cloud-infrastructure';
    } else if (lower.includes('mobile') || lower.includes('ios') || lower.includes('android')) {
      return 'mobile-development';
    } else {
      return 'general-software';
    }
  }

  /**
   * Validate constraints for realism and completeness
   * @param {import('./types.js').Constraint[]} constraints 
   * @returns {Object} Validation result
   */
  validateConstraints(constraints) {
    const validTypes = ['budget', 'timeline', 'team_skills', 'scale', 'compliance', 'region'];
    const issues = [];
    
    for (const constraint of constraints) {
      if (!validTypes.includes(constraint.type)) {
        issues.push(`Unknown constraint type: ${constraint.type}`);
      }
      
      if (!constraint.value || constraint.value.trim() === '') {
        issues.push(`Empty value for constraint: ${constraint.type}`);
      }
    }
    
    return {
      isValid: issues.length === 0,
      issues,
      processedConstraints: constraints.filter(c => c.value && c.value.trim())
    };
  }
}