# Graph Report - web-gombal  (2026-12-19)

## Corpus Check
- Corpus is ~874 words - fits in a single context window. You may not need a graph.

## Summary
- 16 nodes · 11 edges · 5 communities (3 shown, 2 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Button Interaction Logic
- Page Structure and Assets
- Question Response Flow
- Minecraft Theme
- Warning Display

## God Nodes (most connected - your core abstractions)
1. `Special Question Page` - 3 edges
2. `Do you like me? question prompt` - 2 edges
3. `yesButton` - 1 edges
4. `noButton` - 1 edges
5. `warningMessage` - 1 edges
6. `Yes response option` - 1 edges
7. `No response option` - 1 edges
8. `Minecraft-themed card` - 1 edges
9. `Decorative game-themed icons` - 1 edges
10. `Press Start 2P font` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Question and response interaction** — index_question_prompt, index_yes_response, index_no_response [EXTRACTED 1.00]

## Communities (5 total, 2 thin omitted)

### Community 0 - "Button Interaction Logic"
Cohesion: 0.33
Nodes (3): noButton, warningMessage, yesButton

### Community 1 - "Page Structure and Assets"
Cohesion: 0.50
Nodes (4): Press Start 2P font, script.js script, Special Question Page, style.css stylesheet

### Community 2 - "Question Response Flow"
Cohesion: 0.67
Nodes (3): No response option, Do you like me? question prompt, Yes response option

## Knowledge Gaps
- **8 isolated node(s):** `Yes response option`, `No response option`, `Warning message area`, `Minecraft-themed card`, `Decorative game-themed icons` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 13 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `Yes response option`, `No response option`, `Warning message area` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._