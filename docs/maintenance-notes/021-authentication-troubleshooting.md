# Troubleshooting clue: Authentication

- Source: `app.js`
- Focus: initializes Passport before route handlers run.
- Context: Use this note when a related local flow behaves unexpectedly.
- Guardrail: preserve the current WanderLust behavior unless the change is an intentional improvement.

Suggested check:
Review `app.js` and confirm this note still matches the implementation before editing nearby code.

Note id: 021
