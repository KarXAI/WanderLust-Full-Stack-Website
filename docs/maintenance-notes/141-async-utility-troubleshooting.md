# Troubleshooting clue: Async utility

- Source: `utils/wrapAsync.js`
- Focus: wraps async route handlers in a promise chain.
- Context: Use this note when a related local flow behaves unexpectedly.
- Guardrail: preserve the current WanderLust behavior unless the change is an intentional improvement.

Suggested check:
Review `utils/wrapAsync.js` and confirm this note still matches the implementation before editing nearby code.

Note id: 141
