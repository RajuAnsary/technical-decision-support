#!/usr/bin/env node

/**
 * Main entry point for The Referee system
 */

import { RefereeCliInterface } from './cli.js';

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

main().catch(console.error);