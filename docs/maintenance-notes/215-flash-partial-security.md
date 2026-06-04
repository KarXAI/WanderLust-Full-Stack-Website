# Security reminder: Flash partial

- Source: `views/includes/flash.ejs`
- Focus: depends on res.locals values set in app.js.
- Context: Use this note when checking authentication, authorization, or input handling.
- Guardrail: preserve the current WanderLust behavior unless the change is an intentional improvement.

Suggested check:
Review `views/includes/flash.ejs` and confirm this note still matches the implementation before editing nearby code.

Note id: 215
