# Troubleshooting clue: Auth middleware

- Source: `middleware.js`
- Focus: captures the original URL before redirecting unauthenticated users.
- Context: Use this note when a related local flow behaves unexpectedly.
- Guardrail: preserve the current WanderLust behavior unless the change is an intentional improvement.

Suggested check:
Review `middleware.js` and confirm this note still matches the implementation before editing nearby code.

Note id: 061
