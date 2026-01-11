// Core domain types for The Referee system

/**
 * @typedef {Object} UserRequest
 * @property {string} problemStatement - The technical decision problem
 * @property {Constraint[]} [constraints] - Optional constraints
 * @property {string} [domain] - Technical domain (e.g., "web-development", "database")
 */

/**
 * @typedef {Object} Constraint
 * @property {string} type - Type of constraint (budget, timeline, team_skills, etc.)
 * @property {string} value - Constraint value
 * @property {string} [flexibility] - How flexible this constraint is
 */

/**
 * @typedef {Object} Option
 * @property {string} name - Option name
 * @property {string} description - Detailed description
 * @property {string[]} optimizesFor - What this option optimizes for
 * @property {string[]} compromisesOn - What this option sacrifices
 * @property {string[]} hiddenCosts - Hidden costs and long-term implications
 * @property {string[]} typicalUseCases - When this option is commonly used
 */

/**
 * @typedef {Object} DimensionScore
 * @property {string} dimension - Dimension name
 * @property {string} score - "Low", "Medium", or "High"
 * @property {string} [note] - Additional explanation
 */

/**
 * @typedef {Object} ConditionalGuidance
 * @property {string} condition - The "if" condition
 * @property {string} recommendation - The "then" guidance
 * @property {string} reasoning - Why this guidance applies
 */

/**
 * @typedef {Object} RefereeOutput
 * @property {Object} problemInterpretation - Neutral problem restatement
 * @property {string} problemInterpretation.neutralRestatement - Neutral version of the problem
 * @property {string} problemInterpretation.coreDecision - The core decision being made
 * @property {Option[]} viableOptions - 2-4 viable options
 * @property {Object} tradeoffMatrix - Comparison matrix
 * @property {string[]} tradeoffMatrix.dimensions - Comparison dimensions
 * @property {Object[]} tradeoffMatrix.optionComparisons - Option comparisons
 * @property {ConditionalGuidance[]} decisionGuidance - Conditional guidance statements
 * @property {Object} realityCheck - Common mistakes and pitfalls
 * @property {string[]} realityCheck.commonMistakes - Common mistakes teams make
 * @property {string[]} realityCheck.priorityPitfalls - How wrong priorities lead to poor decisions
 * @property {Object} summary - Summary for decision makers
 * @property {string} summary.keyInsight - Main insight
 * @property {string} summary.decisionFramework - How to approach the decision
 */

export {}