# Mini Dashboard

This is a tiny React dashboard demo implemented without a build step (uses CDN-hosted React).

Files

- `index.html` - single-file app containing `Dashboard`, `Counter`, and `Notes` components.

How to run

1. Open `index.html` in a browser. For full compatibility, serve it from a simple static server, e.g.:

```bash
# from the project directory
python -m http.server 3000
# then open http://localhost:3000 in your browser
```

What it demonstrates

- Components: `Dashboard`, `Counter`, `Notes`.
- State: `useState` used for `count`, `notes`, and the `Notes` input.
- Props: `count`, `onIncrement`, `onDecrement`, `notes`, `onAddNote` passed from `Dashboard` to children.
- Events: button clicks and form submit handled.

Acceptance mapping

- Application Renders: index.html loads and shows both widgets.
- Counter Functionality: initial 0, +/- update state in `Dashboard`.
- Notes Functionality: initial notes shown, new notes can be added and input clears.

# InteReactable
