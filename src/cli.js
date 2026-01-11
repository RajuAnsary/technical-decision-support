import { RefereeSystem } from './RefereeSystem.js';

/**
 * Command-line interface for The Referee system
 */
class RefereeCliInterface {
  constructor() {
    this.referee = new RefereeSystem();
  }

  /**
   * Display the analysis results in a readable format
   * @param {import('./types.js').RefereeOutput} output 
   */
  displayResults(output) {
    console.log('\n' + '='.repeat(80));
    console.log('THE REFEREE - TECHNICAL DECISION ANALYSIS');
    console.log('='.repeat(80));

    // Problem Interpretation
    console.log('\n📋 PROBLEM INTERPRETATION');
    console.log('-'.repeat(40));
    console.log(`Problem: ${output.problemInterpretation.neutralRestatement}`);
    console.log(`Core Decision: ${output.problemInterpretation.coreDecision}`);

    // Viable Options
    console.log('\n🎯 VIABLE OPTIONS');
    console.log('-'.repeat(40));
    output.viableOptions.forEach((option, index) => {
      console.log(`\n${index + 1}. ${option.name}`);
      console.log(`   ${option.description}`);
      console.log(`   ✅ Optimizes for: ${option.optimizesFor.join(', ')}`);
      console.log(`   ⚠️  Compromises on: ${option.compromisesOn.join(', ')}`);
      console.log(`   💰 Hidden costs: ${option.hiddenCosts.join(', ')}`);
      console.log(`   🏢 Typical use cases: ${option.typicalUseCases.join(', ')}`);
    });

    // Trade-off Matrix
    console.log('\n📊 TRADE-OFF MATRIX');
    console.log('-'.repeat(40));
    
    // Header
    const maxNameLength = Math.max(...output.viableOptions.map(opt => opt.name.length));
    const header = 'Option'.padEnd(maxNameLength) + ' | ' + 
                  output.tradeoffMatrix.dimensions.map(dim => dim.substring(0, 8).padEnd(8)).join(' | ');
    console.log(header);
    console.log('-'.repeat(header.length));

    // Rows
    output.tradeoffMatrix.optionComparisons.forEach(comparison => {
      const row = comparison.optionName.padEnd(maxNameLength) + ' | ' +
                  comparison.scores.map(score => score.score.padEnd(8)).join(' | ');
      console.log(row);
    });

    // Decision Guidance
    console.log('\n🧭 DECISION GUIDANCE');
    console.log('-'.repeat(40));
    output.decisionGuidance.forEach((guidance, index) => {
      console.log(`${index + 1}. ${guidance.condition}, ${guidance.recommendation}`);
      console.log(`   Reasoning: ${guidance.reasoning}`);
      console.log('');
    });

    // Reality Check
    console.log('\n⚡ REALITY CHECK');
    console.log('-'.repeat(40));
    console.log('Common Mistakes:');
    output.realityCheck.commonMistakes.forEach((mistake, index) => {
      console.log(`${index + 1}. ${mistake}`);
    });
    
    console.log('\nPriority Pitfalls:');
    output.realityCheck.priorityPitfalls.forEach((pitfall, index) => {
      console.log(`${index + 1}. ${pitfall}`);
    });

    // Summary
    console.log('\n💡 SUMMARY');
    console.log('-'.repeat(40));
    console.log(`Key Insight: ${output.summary.keyInsight}`);
    console.log(`Decision Framework: ${output.summary.decisionFramework}`);
    console.log('\nNext Steps:');
    output.summary.nextSteps.forEach((step, index) => {
      console.log(`${index + 1}. ${step}`);
    });

    console.log('\n' + '='.repeat(80));
  }

  /**
   * Run an example analysis
   * @param {number} exampleIndex - Which example to run (0-2)
   */
  async runExample(exampleIndex = 0) {
    const examples = this.referee.getExampleProblems();
    
    if (exampleIndex >= examples.length) {
      console.log(`Example ${exampleIndex} not found. Available examples: 0-${examples.length - 1}`);
      return;
    }

    const example = examples[exampleIndex];
    
    console.log('\n🚀 RUNNING EXAMPLE ANALYSIS');
    console.log(`Problem: ${example.problemStatement}`);
    console.log(`Domain: ${example.domain}`);
    console.log(`Constraints: ${example.constraints.map(c => `${c.type}: ${c.value}`).join(', ')}`);
    
    try {
      const result = await this.referee.analyze(example);
      this.displayResults(result);
    } catch (error) {
      console.error('Analysis failed:', error.message);
    }
  }

  /**
   * Run interactive mode (simplified for demo)
   */
  async runInteractive() {
    console.log('\n🎯 THE REFEREE - Interactive Mode');
    console.log('This is a simplified demo. In a full implementation, this would:');
    console.log('- Prompt for problem statement');
    console.log('- Ask about constraints');
    console.log('- Allow refinement of the analysis');
    console.log('\nFor now, running example analysis...\n');
    
    await this.runExample(0);
  }

  /**
   * Display help information
   */
  displayHelp() {
    console.log('\n🏛️  THE REFEREE - Technical Decision Support System');
    console.log('A neutral system that provides multi-option analysis with explicit trade-offs');
    console.log('\nUsage:');
    console.log('  node src/index.js                    # Run interactive mode');
    console.log('  node src/index.js example [0-2]      # Run specific example');
    console.log('  node src/index.js help               # Show this help');
    console.log('\nExamples:');
    
    const examples = this.referee.getExampleProblems();
    examples.forEach((example, index) => {
      console.log(`  ${index}: ${example.problemStatement} (${example.domain})`);
    });
    
    console.log('\nKey Principles:');
    console.log('  ✅ Always provides 2-4 viable options');
    console.log('  ✅ Explicit trade-offs for each option');
    console.log('  ✅ Conditional guidance ("If X matters more than Y...")');
    console.log('  ❌ Never provides single "best" recommendations');
    console.log('  ❌ No absolute language or universal rankings');
  }
}

// CLI entry point
async function main() {
  const cli = new RefereeCliInterface();
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    await cli.runInteractive();
  } else if (args[0] === 'help') {
    cli.displayHelp();
  } else if (args[0] === 'example') {
    const exampleIndex = parseInt(args[1]) || 0;
    await cli.runExample(exampleIndex);
  } else {
    console.log('Unknown command. Use "help" for usage information.');
  }
}

// Run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { RefereeCliInterface };