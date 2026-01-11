# The Referee - Technical Decision Support System

A neutral technical decision support system that provides multi-option analysis with explicit trade-offs instead of single "best" recommendations.

## Overview

The Referee operates as a neutral technical referee that:
- ✅ Always provides 2-4 viable options
- ✅ Explicitly states what each option optimizes for and compromises on
- ✅ Uses conditional guidance ("If X matters more than Y, then...")
- ✅ Exposes hidden costs and long-term implications
- ❌ Never provides single "best" recommendations
- ❌ Avoids absolute language or universal rankings

## Quick Start

### 🌐 Web Interface (Recommended)

**Option 1: One-click start (Windows)**
```bash
# Double-click start-web.bat or run:
start-web.bat
```

**Option 2: Manual start**
```bash
# Install dependencies
npm install

# Start the web server
npm run web

# Open http://localhost:3000 in your browser
```

### 💻 Command Line Interface
```bash
# Run interactive demo
npm run cli

# Run specific example
npm run cli example 0

# Show help
npm run cli help
```

## How to Use

### Web Interface
1. **Run the server**: Use `start-web.bat` or `npm run web`
2. **Open your browser**: Go to http://localhost:3000
3. **Try examples**: Click on any example card to see instant analysis
4. **Create custom analysis**: Fill out the form with your own problem
5. **Review results**: Get structured analysis with trade-offs and guidance

### Example Scenarios Available
- **Database Selection**: PostgreSQL vs MongoDB vs Redis for e-commerce
- **Frontend Framework**: React vs Vue vs Vanilla JS for dashboards  
- **Cloud Infrastructure**: AWS vs GCP vs Self-hosted for startups

## Features

### 🌐 Web Interface
- Clean, responsive design
- Interactive form with constraint selection
- Real-time analysis results
- Example scenarios with one-click loading
- Mobile-friendly interface

### 💻 Command Line Interface
- Interactive demo mode
- Predefined examples
- Structured text output
- Help system

### 🏗️ Core System

**Example Analysis**

**Problem:** "Choose a database for a new e-commerce application"

**The Referee provides:**

### Viable Options
1. **Relational Database (PostgreSQL/MySQL)**
   - Optimizes for: Data consistency, Complex queries, Mature ecosystem
   - Compromises on: Horizontal scaling complexity, Schema flexibility
   - Hidden costs: Database administration overhead, Migration complexity

2. **Document Database (MongoDB/CouchDB)**
   - Optimizes for: Schema flexibility, Rapid development, Horizontal scaling
   - Compromises on: Data consistency guarantees, Complex relational queries
   - Hidden costs: Data modeling complexity, Potential data duplication

3. **Key-Value Store (Redis/DynamoDB)**
   - Optimizes for: Read/write performance, Horizontal scaling, Low latency
   - Compromises on: Query flexibility, Data relationships
   - Hidden costs: Limited querying capabilities, Memory usage

### Trade-off Matrix
| Option          | Cost | Complexity | Scalability | Flexibility | Maintenance | Learning |
|-----------------|------|------------|-------------|-------------|-------------|----------|
| Relational DB   | Med  | Medium     | Low         | Medium      | Low         | Low      |
| Document DB     | Med  | Medium     | High        | High        | Medium      | Medium   |
| Key-Value Store | Low  | Low        | High        | Low         | Low         | Medium   |

### Conditional Guidance
- If **data consistency** is your top priority, Relational Database would be preferable
- If **rapid development and schema flexibility** matter most, Document Database would be suitable
- If **performance and scalability** are critical, Key-Value Store would be preferable
- If budget is constrained AND timeline is tight, focus on options with lower learning curves

## Architecture

The system follows a pipeline architecture:

```
Input Processing → Option Generation → Trade-off Analysis → Conditional Logic → Structured Output
```

### Core Components

- **InputProcessor**: Neutralizes problem statements and validates constraints
- **OptionGenerator**: Generates 2-4 viable options based on domain knowledge
- **TradeoffAnalyzer**: Scores options across 6 standardized dimensions
- **ConditionalLogicEngine**: Creates "If X then Y" guidance statements
- **OutputFormatter**: Ensures consistent, neutral presentation

## Supported Domains

- Database selection
- Web development frameworks
- Cloud infrastructure
- Mobile development
- General software decisions

## Supported Constraints

- Budget (low, moderate, high)
- Timeline (short, medium, long)
- Team skills (beginner, intermediate, expert)
- Scale requirements (small, medium, large)
- Compliance requirements
- Geographic/regional constraints

## Design Principles

### 1. Multi-Option Analysis
Always presents 2-4 genuinely different approaches, never a single recommendation.

### 2. Explicit Trade-offs
Every option clearly states what it optimizes for and what it sacrifices.

### 3. Conditional Guidance
Uses "If X matters more than Y, then Option A is preferable" format.

### 4. Neutrality Enforcement
Avoids absolute terms like "best", "always", "must", "should".

### 5. Structured Consistency
All outputs follow the same 6-section format for predictable analysis.

## Implementation Notes

This is a minimal MVP implementation demonstrating the core concepts. A production system would include:

- More comprehensive domain knowledge
- Advanced constraint processing
- Property-based testing for correctness validation
- Web interface and API endpoints
- Integration with external data sources
- Machine learning for option discovery

## Spec-Driven Development

This system was built following the Kiro spec methodology:
1. **Requirements** - Defined user needs and acceptance criteria
2. **Design** - Created architecture with correctness properties
3. **Tasks** - Broke implementation into discrete coding steps

The complete specification is available in `.kiro/specs/the-referee/`.

## Key Features Demonstrated

- **Neutral Analysis**: No single recommendations, only conditional guidance
- **Trade-off Transparency**: Explicit costs and compromises for each option
- **Structured Output**: Consistent 6-section format across all analyses
- **Constraint Integration**: Adapts guidance based on user constraints
- **Domain Knowledge**: Predefined options for common technical decisions

## Example Output Structure

```
1. Problem Interpretation - Neutral restatement of the decision
2. Viable Options - 2-4 options with optimizations/compromises
3. Trade-off Matrix - Standardized comparison across 6 dimensions
4. Decision Guidance - Conditional statements for different priorities
5. Reality Check - Common mistakes and priority pitfalls
6. Summary - Key insights and decision framework
```

This approach helps technical teams make informed decisions by understanding trade-offs rather than following generic "best practice" recommendations.