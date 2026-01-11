/**
 * OptionGenerator - Generates viable technical options based on problem domain
 * Validates: Requirements 1.1, 1.2, 1.4
 */
export class OptionGenerator {
  constructor() {
    // Predefined option templates for common technical decisions
    this.optionTemplates = {
      'database': [
        {
          name: 'Relational Database (PostgreSQL/MySQL)',
          description: 'Traditional SQL database with ACID guarantees and structured schema',
          optimizesFor: ['Data consistency', 'Complex queries', 'Mature ecosystem', 'Developer familiarity'],
          compromisesOn: ['Horizontal scaling complexity', 'Schema flexibility', 'Performance at massive scale'],
          hiddenCosts: ['Database administration overhead', 'Migration complexity for schema changes', 'Licensing costs for enterprise features'],
          typicalUseCases: ['Financial systems', 'E-commerce platforms', 'Content management systems']
        },
        {
          name: 'Document Database (MongoDB/CouchDB)',
          description: 'NoSQL database storing data as flexible documents',
          optimizesFor: ['Schema flexibility', 'Rapid development', 'Horizontal scaling', 'JSON-like data structures'],
          compromisesOn: ['Data consistency guarantees', 'Complex relational queries', 'Storage efficiency'],
          hiddenCosts: ['Data modeling complexity', 'Potential data duplication', 'Learning curve for teams familiar with SQL'],
          typicalUseCases: ['Content management', 'Real-time analytics', 'Rapid prototyping']
        },
        {
          name: 'Key-Value Store (Redis/DynamoDB)',
          description: 'Simple key-value storage optimized for speed and scale',
          optimizesFor: ['Read/write performance', 'Horizontal scaling', 'Simplicity', 'Low latency'],
          compromisesOn: ['Query flexibility', 'Data relationships', 'Complex data structures'],
          hiddenCosts: ['Limited querying capabilities', 'Application-level relationship management', 'Memory usage for in-memory stores'],
          typicalUseCases: ['Caching layers', 'Session storage', 'Real-time leaderboards']
        }
      ],
      'web-development': [
        {
          name: 'React with TypeScript',
          description: 'Component-based library with static typing for building user interfaces',
          optimizesFor: ['Developer productivity', 'Type safety', 'Large ecosystem', 'Component reusability'],
          compromisesOn: ['Bundle size', 'Learning curve', 'Build complexity'],
          hiddenCosts: ['TypeScript compilation overhead', 'Dependency management complexity', 'Frequent ecosystem changes'],
          typicalUseCases: ['Large-scale applications', 'Teams with JavaScript experience', 'Projects requiring type safety']
        },
        {
          name: 'Vue.js with Composition API',
          description: 'Progressive framework with gentle learning curve and flexible architecture',
          optimizesFor: ['Learning curve', 'Template syntax familiarity', 'Incremental adoption', 'Developer experience'],
          compromisesOn: ['Ecosystem size', 'Enterprise adoption', 'Advanced tooling'],
          hiddenCosts: ['Smaller talent pool', 'Fewer third-party components', 'Less corporate backing'],
          typicalUseCases: ['Small to medium applications', 'Teams new to modern frameworks', 'Gradual migration projects']
        },
        {
          name: 'Vanilla JavaScript with Web Components',
          description: 'Standards-based approach using native browser APIs',
          optimizesFor: ['No framework dependencies', 'Standards compliance', 'Long-term stability', 'Performance'],
          compromisesOn: ['Development speed', 'Browser compatibility', 'Ecosystem support'],
          hiddenCosts: ['More boilerplate code', 'Manual state management', 'Cross-browser testing complexity'],
          typicalUseCases: ['Library development', 'Long-term maintenance projects', 'Performance-critical applications']
        }
      ],
      'cloud-infrastructure': [
        {
          name: 'AWS with Managed Services',
          description: 'Comprehensive cloud platform with extensive managed service offerings',
          optimizesFor: ['Service breadth', 'Scalability', 'Enterprise features', 'Market maturity'],
          compromisesOn: ['Cost complexity', 'Vendor lock-in', 'Learning curve'],
          hiddenCosts: ['Data transfer costs', 'Service complexity management', 'Certification and training needs'],
          typicalUseCases: ['Enterprise applications', 'Startups needing to scale quickly', 'Complex multi-service architectures']
        },
        {
          name: 'Google Cloud Platform',
          description: 'Cloud platform with strong AI/ML capabilities and developer tools',
          optimizesFor: ['AI/ML integration', 'Developer experience', 'Kubernetes native', 'Data analytics'],
          compromisesOn: ['Service maturity', 'Enterprise sales support', 'Geographic availability'],
          hiddenCosts: ['Smaller ecosystem', 'Migration complexity from other clouds', 'Less third-party tooling'],
          typicalUseCases: ['Data-heavy applications', 'AI/ML projects', 'Kubernetes-first architectures']
        },
        {
          name: 'Self-Hosted Infrastructure',
          description: 'On-premises or dedicated server infrastructure you manage directly',
          optimizesFor: ['Cost predictability', 'Data control', 'Customization', 'No vendor lock-in'],
          compromisesOn: ['Operational overhead', 'Scalability speed', 'Disaster recovery complexity'],
          hiddenCosts: ['Infrastructure management expertise', 'Hardware refresh cycles', 'Security and compliance overhead'],
          typicalUseCases: ['Regulated industries', 'Cost-sensitive applications', 'Specialized hardware requirements']
        }
      ]
    };
  }

  /**
   * Generate 2-4 viable options based on the decision context
   * @param {Object} context - Decision context with domain and constraints
   * @returns {import('./types.js').Option[]} Array of viable options
   */
  generateOptions(context) {
    const domain = context.domain || 'general-software';
    let options = this.optionTemplates[domain] || this.getGenericOptions();
    
    // Filter options based on constraints
    if (context.constraints && context.constraints.length > 0) {
      options = this.filterByConstraints(options, context.constraints);
    }
    
    // Ensure we have 2-4 options
    if (options.length < 2) {
      // Add generic options if domain-specific ones are insufficient
      const genericOptions = this.getGenericOptions();
      options = [...options, ...genericOptions].slice(0, 4);
    } else if (options.length > 4) {
      // Limit to 4 options for clarity
      options = options.slice(0, 4);
    }
    
    return options;
  }

  /**
   * Filter options based on user constraints
   * @param {import('./types.js').Option[]} options 
   * @param {import('./types.js').Constraint[]} constraints 
   * @returns {import('./types.js').Option[]} Filtered options
   */
  filterByConstraints(options, constraints) {
    return options.filter(option => {
      for (const constraint of constraints) {
        if (constraint.type === 'budget' && constraint.value.toLowerCase().includes('low')) {
          // Filter out expensive options for low budget
          if (option.hiddenCosts.some(cost => 
            cost.toLowerCase().includes('licensing') || 
            cost.toLowerCase().includes('enterprise')
          )) {
            return false;
          }
        }
        
        if (constraint.type === 'team_skills' && constraint.value.toLowerCase().includes('beginner')) {
          // Filter out complex options for beginner teams
          if (option.compromisesOn.some(compromise => 
            compromise.toLowerCase().includes('learning curve') ||
            compromise.toLowerCase().includes('complexity')
          )) {
            return false;
          }
        }
        
        if (constraint.type === 'timeline' && constraint.value.toLowerCase().includes('short')) {
          // Filter out options with long setup times
          if (option.hiddenCosts.some(cost => 
            cost.toLowerCase().includes('learning') ||
            cost.toLowerCase().includes('setup')
          )) {
            return false;
          }
        }
      }
      return true;
    });
  }

  /**
   * Get generic options when domain-specific ones aren't available
   * @returns {import('./types.js').Option[]} Generic options
   */
  getGenericOptions() {
    return [
      {
        name: 'Established Solution',
        description: 'Mature, widely-adopted technology with proven track record',
        optimizesFor: ['Stability', 'Community support', 'Documentation', 'Talent availability'],
        compromisesOn: ['Innovation', 'Modern features', 'Performance optimization'],
        hiddenCosts: ['Technical debt from legacy patterns', 'Slower adoption of new practices'],
        typicalUseCases: ['Enterprise environments', 'Risk-averse projects', 'Long-term maintenance']
      },
      {
        name: 'Modern Alternative',
        description: 'Newer technology with improved developer experience and performance',
        optimizesFor: ['Developer productivity', 'Performance', 'Modern patterns', 'Future-proofing'],
        compromisesOn: ['Ecosystem maturity', 'Learning curve', 'Community size'],
        hiddenCosts: ['Migration risks', 'Smaller talent pool', 'Potential breaking changes'],
        typicalUseCases: ['Greenfield projects', 'Performance-critical applications', 'Innovation-focused teams']
      },
      {
        name: 'Hybrid Approach',
        description: 'Combination of established and modern technologies',
        optimizesFor: ['Risk mitigation', 'Gradual migration', 'Leveraging existing skills'],
        compromisesOn: ['Complexity', 'Consistency', 'Maintenance overhead'],
        hiddenCosts: ['Integration complexity', 'Multiple technology stacks to maintain'],
        typicalUseCases: ['Large existing systems', 'Gradual modernization', 'Mixed team skill levels']
      }
    ];
  }

  /**
   * Validate that options represent genuinely different approaches
   * @param {import('./types.js').Option[]} options 
   * @returns {boolean} True if options are sufficiently diverse
   */
  validateDiversity(options) {
    if (options.length < 2) return false;
    
    // Check that options have different optimization focuses
    const optimizationSets = options.map(opt => new Set(opt.optimizesFor));
    
    for (let i = 0; i < optimizationSets.length; i++) {
      for (let j = i + 1; j < optimizationSets.length; j++) {
        const intersection = new Set([...optimizationSets[i]].filter(x => optimizationSets[j].has(x)));
        const union = new Set([...optimizationSets[i], ...optimizationSets[j]]);
        
        // If options share more than 50% of their optimizations, they're too similar
        if (intersection.size / union.size > 0.5) {
          return false;
        }
      }
    }
    
    return true;
  }
}