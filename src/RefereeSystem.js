import { InputProcessor } from './InputProcessor.js';
import { OptionGenerator } from './OptionGenerator.js';
import { TradeoffAnalyzer } from './TradeoffAnalyzer.js';
import { ConditionalLogicEngine } from './ConditionalLogicEngine.js';
import { OutputFormatter } from './OutputFormatter.js';

/**
 * RefereeSystem - Main orchestrator for technical decision support
 * Implements the complete pipeline: Input → Options → Analysis → Guidance → Output
 */
export class RefereeSystem {
  constructor() {
    this.inputProcessor = new InputProcessor();
    this.optionGenerator = new OptionGenerator();
    this.tradeoffAnalyzer = new TradeoffAnalyzer();
    this.conditionalLogicEngine = new ConditionalLogicEngine();
    this.outputFormatter = new OutputFormatter();
  }

  /**
   * Analyze a technical decision problem and provide neutral guidance
   * @param {import('./types.js').UserRequest} request 
   * @returns {Promise<import('./types.js').RefereeOutput>} Complete analysis
   */
  async analyze(request) {
    try {
      // Stage 1: Process and validate input
      const parsedRequest = this.inputProcessor.parseRequest(request);
      
      // Validate constraints if provided
      if (request.constraints && request.constraints.length > 0) {
        const validation = this.inputProcessor.validateConstraints(request.constraints);
        if (!validation.isValid) {
          throw new Error(`Invalid constraints: ${validation.issues.join(', ')}`);
        }
        parsedRequest.constraints = validation.processedConstraints;
      }

      // Stage 2: Generate viable options
      const context = {
        domain: parsedRequest.domain,
        constraints: parsedRequest.constraints || [],
        originalProblem: parsedRequest.originalProblem
      };

      const options = this.optionGenerator.generateOptions(context);
      
      // Validate we have sufficient options
      if (options.length < 2) {
        throw new Error('Unable to generate sufficient viable options for this problem. Consider relaxing constraints or reframing the problem.');
      }

      // Validate option diversity
      if (!this.optionGenerator.validateDiversity(options)) {
        console.warn('Generated options may be too similar - consider expanding the analysis scope');
      }

      // Stage 3: Perform trade-off analysis
      const tradeoffMatrix = this.tradeoffAnalyzer.generateMatrix(options, context);
      
      // Validate trade-off differentiation
      if (!this.tradeoffAnalyzer.validateTradeoffDifferences(options, context)) {
        console.warn('Options show limited trade-off differentiation across dimensions');
      }

      // Stage 4: Generate conditional guidance
      const conditionalGuidance = this.conditionalLogicEngine.generateGuidance(options, context);
      
      // Add nested conditionals for complex scenarios
      if (context.constraints.length >= 2) {
        const nestedGuidance = this.conditionalLogicEngine.generateNestedConditionals(options, context.constraints);
        conditionalGuidance.push(...nestedGuidance);
      }

      // Stage 5: Format output
      const analysisData = {
        parsedRequest,
        options,
        tradeoffMatrix,
        conditionalGuidance,
        context
      };

      const formattedOutput = this.outputFormatter.formatResponse(analysisData);
      
      // Validate neutrality
      if (!this.outputFormatter.validateNeutrality(formattedOutput)) {
        console.warn('Output may contain non-neutral language');
      }

      return formattedOutput;

    } catch (error) {
      return this.handleError(error, request);
    }
  }

  /**
   * Handle errors gracefully and provide helpful guidance
   * @param {Error} error 
   * @param {import('./types.js').UserRequest} request 
   * @returns {import('./types.js').RefereeOutput} Error response
   */
  handleError(error, request) {
    console.error('RefereeSystem error:', error.message);

    return {
      problemInterpretation: {
        neutralRestatement: request.problemStatement || 'Unable to process problem statement',
        coreDecision: 'Error in decision analysis'
      },
      viableOptions: [],
      tradeoffMatrix: {
        dimensions: [],
        optionComparisons: []
      },
      decisionGuidance: [{
        condition: 'If you encounter this error',
        recommendation: 'consider simplifying the problem statement or relaxing constraints',
        reasoning: error.message
      }],
      realityCheck: {
        commonMistakes: ['Providing overly complex or ambiguous problem statements'],
        priorityPitfalls: ['Not clearly defining constraints and their relative importance']
      },
      summary: {
        keyInsight: 'Unable to complete analysis due to input or processing issues',
        decisionFramework: 'Please refine your problem statement and try again',
        nextSteps: [
          'Simplify the problem statement',
          'Clearly define constraints',
          'Ensure the problem is within a supported domain'
        ]
      }
    };
  }

  /**
   * Get supported domains for problem analysis
   * @returns {string[]} List of supported domains
   */
  getSupportedDomains() {
    return [
      'database',
      'web-development', 
      'cloud-infrastructure',
      'mobile-development',
      'general-software'
    ];
  }

  /**
   * Get supported constraint types
   * @returns {string[]} List of supported constraint types
   */
  getSupportedConstraints() {
    return [
      'budget',
      'timeline',
      'team_skills',
      'scale',
      'compliance',
      'region'
    ];
  }

  /**
   * Validate a request before processing
   * @param {import('./types.js').UserRequest} request 
   * @returns {Object} Validation result
   */
  validateRequest(request) {
    const issues = [];

    if (!request.problemStatement || request.problemStatement.trim() === '') {
      issues.push('Problem statement is required');
    }

    if (request.problemStatement && request.problemStatement.length < 10) {
      issues.push('Problem statement is too short - please provide more detail');
    }

    if (request.constraints) {
      for (const constraint of request.constraints) {
        if (!this.getSupportedConstraints().includes(constraint.type)) {
          issues.push(`Unsupported constraint type: ${constraint.type}`);
        }
      }
    }

    return {
      isValid: issues.length === 0,
      issues
    };
  }

  /**
   * Get example problems for demonstration
   * @returns {import('./types.js').UserRequest[]} Example requests
   */
  getExampleProblems() {
    return [
      {
        problemStatement: 'Choose a database for a new e-commerce application',
        constraints: [
          { type: 'budget', value: 'moderate' },
          { type: 'scale', value: 'medium to high' }
        ],
        domain: 'database'
      },
      {
        problemStatement: 'Select a frontend framework for a team dashboard',
        constraints: [
          { type: 'team_skills', value: 'mixed JavaScript experience' },
          { type: 'timeline', value: '3 months' }
        ],
        domain: 'web-development'
      },
      {
        problemStatement: 'Decide on cloud infrastructure for a startup',
        constraints: [
          { type: 'budget', value: 'low initially, scaling with growth' },
          { type: 'team_skills', value: 'limited DevOps experience' }
        ],
        domain: 'cloud-infrastructure'
      }
    ];
  }
}