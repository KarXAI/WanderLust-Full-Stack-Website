# Maintenance note: Auth middleware

- Source: `middleware.js`
- Focus: moves the saved redirect URL into res.locals.
- Context: Use this note when making a small maintenance change near this file.
- Guardrail: preserve the current WanderLust behavior unless the change is an intentional improvement.

Suggested check:
Review `middleware.js` and confirm this note still matches the implementation before editing nearby code.

Note id: 057
