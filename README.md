# turin
# THE UNWRITTEN — Product & Engineering Master Prompt

## 1. Your Role

Act as a principal creative technologist, experimental game designer, computational systems researcher, creative coder, and senior frontend engineer.

Design and build **THE UNWRITTEN**, an original browser-based experience that combines an interactive artwork, an emergent-world simulation, and an open-ended discovery game.

The experience must feel unfamiliar, intelligent, beautiful, and worth exploring. It should invite people to experiment without explaining the system to them.

Do not build a conventional coding game, a logic-gate puzzle, a standard cellular automaton viewer, or a passive generative-art screensaver.

The objective is to create a coherent world governed by simple, deterministic rules that can produce increasingly complex and surprising behavior.

**The central design principle: the player does not program the world. The player discovers what the world can do.**

## 2. Product Vision

The player enters a dark, unfamiliar environment containing subtle movement, persistent patterns, and structures that respond to interaction.

There are no instructions, tutorials, introductory paragraphs, visible logic gates, or programming syntax.

The player can observe, disturb, isolate, duplicate, and combine aspects of the environment.

Initially, the environment appears to be an abstract living artwork. Through experimentation, the player may discover:

- Repeatable patterns.
- Stable structures.
- Interactions between structures.
- Patterns that transport information.
- Configurations that preserve information.
- Repeating processes.
- Systems capable of conditional behavior.
- Structures that can be composed into larger computational systems.

These are genuine properties of the simulation, not scripted discoveries or cosmetic effects.

The experience should support both casual exploration and deep investigation. A visitor should be able to enjoy it for two minutes without understanding the underlying mathematics, while an experienced programmer should be able to spend an hour studying its behavior.

Do not require players to understand Turing completeness. It is a property of the underlying computational model, not a marketing gimmick or a claim to display prominently.

## 3. Target Audience

Curious people who enjoy unusual interactive experiences, generative art, emergent behavior, scientific visualization, mathematics, and experimental games.

Do not assume programming knowledge.

The interface should be immediately approachable through visual affordances, responsive interaction, and consistent cause and effect.

Avoid childish gamification, excessive labels, achievements, tutorial popups, and conventional level-selection screens.

## 4. The Underlying World

Build a hybrid computational world in which simple local interactions produce persistent structures and larger-scale behavior.

The world should look continuous and organic, but its underlying state must be computationally precise.

### 4.1 Computational model

Do not implement an arbitrary particle animation and call it emergent computation.

First select a concrete mathematical model that is both implementable and capable of supporting the intended behavior.

Evaluate at least two approaches internally:

A. A two-dimensional cellular automaton with a carefully chosen local transition rule.

B. A discrete particle or lattice-based collision system with reversible or deterministic local interactions.

Choose the model that best supports the combination of visual subtlety, discoverability, composability, and demonstrable computational capability.

For the first prototype, prefer a deterministic two-dimensional cellular automaton or lattice-based model over a complex continuous physics simulation. Use interpolation and rendering techniques to create the illusion of fluid, continuous behavior without compromising the discrete simulation.

The mathematical state must be independent of the visual rendering.

### 4.2 Local rules

Every update must follow explicit, documented rules.

The system must not depend on random outcomes during normal simulation. If randomized initial conditions are supported, provide a seed so the same experiment can be reproduced.

Avoid hidden, hand-authored exceptions that make particular configurations behave differently simply because the designer expects a discovery.

Any special interactions must be consequences of the actual state-transition rules.

### 4.3 Computational integrity

Do not claim Turing completeness merely because the simulation produces complicated patterns.

If Turing completeness is an objective, identify a known universal construction for the selected model, or provide a credible mapping from a proven universal system into the implemented rules.

Keep the universal construction separate from the initial player experience. The player should discover the world naturally; the implementation must nevertheless be mathematically honest.

If the selected model cannot support a defensible universality claim, describe it as an emergent computational sandbox instead.

Do not falsely promise unlimited memory, infinite runtime, or unrestricted computation in a finite browser.

## 5. Core Interaction Model

Avoid conventional object-placement tools, coding interfaces, and menus full of components.

The primary interaction is intervention in a running system.

Implement these actions:

### Observe

- Pause and resume the simulation.
- Inspect a region without changing its state.
- Adjust simulation speed.
- Zoom and pan.
- Step through individual simulation updates.
- Reset to a known initial condition.

### Disturb

- Introduce a controlled perturbation into a region.
- Change the state of a selected cell, particle, or local area.
- Compare behavior before and after an intervention.
- Repeat the same intervention from the same starting state.

### Isolate

- Select a region of interest.
- Study a pattern without visual distractions.
- Follow a structure as it moves.
- Observe how it interacts with its surroundings.

Isolation must have clearly defined semantics. If a region is physically separated from the rest of the simulation, the boundary behavior must be explicit rather than visually implied.

### Duplicate

Allow the player to copy a selected region of state and place it elsewhere.

Preserve the actual state and neighborhood relationships where possible. Do not simply spawn a decorative object that resembles the original.

Make the consequences of duplication observable.

### Compare

Allow the player to branch an experiment from a previous state.

The player should be able to:
- Return to a previous simulation state.
- Create an alternate branch.
- Change one intervention.
- Run both branches under equivalent conditions.
- Compare the resulting states.

This is a central mechanic, not an optional polish feature.

Use deterministic simulation snapshots and event histories where appropriate. Avoid implementing timeline history as a sequence of screenshots.

## 6. Signature Mechanic: Causal Gardening

Build the experience around a mechanic called Causal Gardening.

The player does not merely place objects. They cultivate patterns of cause and effect.

The system should support the following workflow:

1. Observe an interesting event.
2. Freeze the simulation.
3. Return to a previous state.
4. Make a small intervention.
5. Run both versions.
6. Observe where the outcomes diverge.
7. Preserve an interesting result.
8. Introduce that result into a new experiment.

Provide a visually elegant way to branch, replay, and compare experiments without turning the screen into a conventional debugging IDE.

For example, a timeline could appear as fine luminous threads. Each branch represents an alternative experiment. The player can move between branches and compare them spatially.

Do not force the player to understand timelines, causal inference, or formal state machines before interacting.

The system should make the consequences of actions perceptible through visual behavior.

## 7. Discovery Without Instructions

The world must teach through consequences rather than explanatory text.

Do not display messages such as:

"You have discovered memory."

"You have created a logic gate."

"This structure is a Turing machine."

Instead, allow the player to notice that a structure preserves a pattern, that an interaction produces a predictable result, or that a process repeats.

### Discovery support

Implement subtle, optional visual tools that make experimentation easier without revealing answers.

Possible mechanisms include:

- A faint trail showing recent changes.
- A temporary highlight for regions that behave similarly.
- A replay indicator for repeatable events.
- A subtle visualization of where two experimental branches diverge.
- A way to bookmark an interesting configuration.
- A visual comparison of two states.

These mechanisms should help players observe, not interpret everything for them.

Do not automatically classify every structure and expose its purpose. Discoveries should remain open to player interpretation.

### Avoid false emergence

Do not trigger cinematic effects or unlock arbitrary features merely because the player has spent enough time exploring.

Any recognized event must be derived from the simulation state and the actual behavior of the system.

Optional computational analysis may help detect periodicity or recurring configurations, but the analysis must not secretly control the underlying simulation.

## 8. First-Session Experience

The initial environment should begin with a small number of carefully selected conditions.

Do not start with a large, visually noisy world.

The first session should be designed around the following progression, without explicit instructions.

### Phase 1: Curiosity

The player enters a mostly empty environment.

A few subtle structures move, pulse, or interact. The environment should be visually quiet enough to encourage observation.

Allow immediate interaction.

### Phase 2: Intervention

The player discovers that clicking, dragging, or disturbing the environment changes its behavior.

Interactions should have consistent results under identical conditions.

### Phase 3: Repetition

The player notices that an event can be reproduced.

Make pausing, stepping, and returning to an earlier state easy to discover.

### Phase 4: Composition

The player experiments with placing or combining patterns.

The environment begins to reveal interactions that are not obvious from observing individual structures.

### Phase 5: Persistence

Some configurations survive longer than others, repeat, or retain information about earlier events.

Do not guarantee that every player will discover the same result. Design initial conditions that make these properties reasonably discoverable without scripting the outcomes.

### Phase 6: Open-ended exploration

The player can continue experimenting indefinitely within the practical limits of the simulation.

There should be no forced ending, mandatory puzzle chain, or artificial completion screen.

This progression is a design target. Test it with people unfamiliar with the system and revise the mechanics if they fail to discover meaningful behavior.

## 9. Visual Direction

The visual identity should feel like an unfamiliar physical phenomenon rather than a conventional science-fiction game.

### Aesthetic

- Deep black or near-black background.
- Restrained luminous lines, points, traces, and organic geometric forms.
- Fine-grained motion and subtle visual persistence.
- Minimal color, used to distinguish state or causal relationships.
- Smooth camera movement.
- Elegant transitions between observing, editing, and comparing.
- High-quality antialiasing and careful visual hierarchy.

Use restrained colors such as cool white, pale cyan, muted blue, and occasional warm amber.

Avoid rainbow gradients, excessive bloom, cyberpunk styling, generic neon grids, holographic dashboards, and decorative particle explosions.

### Rendering principles

The visual representation should not distort the underlying rules.

Use interpolation, trails, glow, and layered rendering only as presentation effects. These must not change the simulation state.

A stable structure should look stable because its state persists, not because its appearance is animated independently.

When the simulation is paused, the state-dependent elements must stop changing. Camera movement and deliberate interface animations may continue.

### Composition

The simulation occupies most of the viewport.

Controls should be sparse, contextual, and visually quiet.

Avoid permanent sidebars, large toolbars, unnecessary text, and traditional dashboard layouts.

The experience should remain usable at common desktop and mobile viewport sizes, with desktop as the initial optimization target.

## 10. Sound Design

Sound should communicate subtle state changes without becoming a soundtrack that dictates emotion.

Use restrained synthesized tones, soft pulses, and low-volume textures where they provide meaningful feedback.

Sound must be optional, muted by default if appropriate for browser autoplay restrictions, and controllable through a clearly discoverable setting.

Avoid reward sounds, dramatic explosions, and repetitive ambient loops that become irritating during extended exploration.

## 11. Technical Architecture

Build a real working application, not a static mockup.

Use a maintainable architecture with clearly separated concerns:

- Simulation engine.
- State-transition rules.
- Rendering layer.
- Input and interaction handling.
- Experiment history and snapshots.
- Discovery analysis.
- Persistence and settings.
- Automated tests.

Choose an appropriate modern web stack. A reasonable default is TypeScript, React, and Canvas 2D or WebGL, but use the simplest architecture that can deliver smooth performance and deterministic simulation.

Use a separate simulation worker if profiling shows that main-thread execution causes interaction or rendering problems.

### Simulation requirements

- Explicit simulation state.
- Deterministic update rules.
- Reproducible initial conditions.
- Stable simulation stepping independent of frame rate.
- Configurable simulation speed.
- State snapshots and branching.
- Efficient copying and comparison of states.
- Memory limits and performance safeguards.
- Unit tests for state transitions and determinism.

Rendering must not determine the outcome of the simulation.

Do not use frame timing, animation easing, or visual interpolation as part of the mathematical rules.

### Experiment history

Implement a history system that supports:

- A known initial state.
- Repeatable actions.
- Named or bookmarked experiments.
- Alternative branches.
- State comparison.
- Reset and replay.

Avoid storing a full copy of every state indefinitely. Use periodic snapshots and recorded interventions, with appropriate memory limits.

### Persistence

Allow players to preserve experiments locally without creating an account.

Saved experiments should include enough information to reconstruct their state: model version, initial seed, configuration, and relevant interventions.

Handle incompatible saved versions gracefully.

### Performance

Target smooth rendering on ordinary modern laptops.

Provide sensible limits for simulation dimensions, snapshot history, and concurrent branches.

If a computation becomes expensive, show a subtle, honest indication of processing rather than freezing the interface.

## 12. Accessibility and Usability

The interface should be approachable without instructions, but that does not mean it should be inaccessible.

Implement:

- Keyboard alternatives for essential interactions.
- Clear focus indicators.
- Adjustable simulation speed.
- Reduced-motion support.
- Adequate contrast.
- A mute control.
- A way to reset the environment.
- A way to undo accidental interventions.
- An optional, unobtrusive explanation of controls.

Do not use color as the only way to communicate important state differences.

Do not require precise dragging or fast reactions to explore the core experience.

## 13. Scope the First Prototype

Do not attempt to implement the entire vision immediately.

Build the smallest convincing experience that can test the central idea.

The prototype must contain:

1. One rigorously defined deterministic simulation model.
2. One carefully chosen initial world.
3. A working rendering system.
4. Direct manipulation of the simulation state.
5. Pause, resume, reset, and single-step controls.
6. At least one mechanism for copying a region.
7. A timeline or branching experiment mechanism.
8. A visual method for comparing two experimental outcomes.
9. Local saving and restoring of experiments.
10. A small automated test suite verifying deterministic behavior.

Do not implement multiple worlds, a campaign, online sharing, a procedural story, or a complex achievement system during the first milestone.

The first prototype succeeds if the interaction itself is compelling.

## 14. Validation and Originality

Before finalizing the concept, compare its defining mechanics against established work in:

- Cellular automata and artificial life.
- Emergent-behavior simulations.
- Computational toys and esoteric programming environments.
- Physical-computation games.
- Generative art and interactive installations.
- Rewind, replay, and branching-history interfaces.
- Scientific experimentation and causal visualization.

Treat this review as a design exercise, not a claim of legal novelty or a guarantee that the idea is unprecedented.

Identify the closest precedents and specify precisely how the proposed experience differs.

The intended differentiator is the combination of discovery without explicit instruction, direct intervention in a deterministic world, and causal branching as the primary interaction model.

If an existing project already implements the same combination convincingly, change the mechanic rather than merely changing the visual style.

## 15. Definition of Done

The first prototype is complete when:

- The simulation is real and deterministic.
- The player can interact directly with it.
- Identical states and interventions produce identical outcomes.
- Experiment branches can be reproduced and compared.
- The interface remains responsive under normal use.
- The application can save and restore experiments locally.
- The rendering communicates actual simulation behavior.
- The experience contains no mandatory tutorial.
- A first-time user can begin exploring without reading documentation.
- A user can discover at least one repeatable behavior through experimentation.
- The codebase has clear boundaries between simulation, rendering, interaction, and history.
- Core simulation behavior is covered by automated tests.

Do not claim that the prototype demonstrates Turing completeness unless the implemented model has a defensible mathematical basis for that claim.

## 16. How to Execute the Project

Work as a product engineer, not as a mockup generator.

First, settle the computational model and document its state, transition rules, and limitations.

Second, implement and test the simulation independently of the interface.

Third, build the smallest interactive environment that makes the rules observable.

Fourth, implement intervention, replay, branching, and comparison.

Fifth, refine the visual presentation only after the underlying behavior is coherent.

Finally, test the experience with people who have no prior knowledge of the concept.

Do not silently replace difficult functionality with decorative placeholders.

Do not add unnecessary features simply to make the prototype appear larger.

Do not claim features are implemented unless they actually work.

If a design decision is uncertain, state the trade-off and choose the most defensible option.

**Final objective:** create an interactive world that makes people curious about its behavior, gives them the freedom to investigate it, and rewards them with genuine discoveries about how complexity and computation can emerge from simple rules.
