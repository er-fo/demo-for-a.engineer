# Product Decision

## Result

We will build a **browser-based pre-internship prototype** that turns a small amount of early project input into a **simple 3D building representation plus transparent engineering outputs**.

Working title:

**Project Brief -> Massing -> Engineering Summary**

This is **not** a full BIM tool, not a CAD agent, and not a production A.Engineer feature.
It is a **proof artifact** designed to show a plausible next step for A.Engineer:

> extending from AI-assisted engineering calculations and reporting into **model-aware building workflows**

## What We Are Actually Building

### Core user flow

1. The user selects a sample project or enters a short structured brief.
2. The app turns that brief into a simple building massing setup.
3. The app shows the result in a browser-based 3D viewer.
4. The app computes a small set of engineering-relevant quantities.
5. The app presents an inspectable summary with assumptions, formulas, and outputs.

### Inputs

The prototype will accept a very small set of fields such as:

- project type
- footprint dimensions
- number of floors
- floor-to-floor height
- facade ratio assumptions
- basic material/system assumptions

Optional:

- a short natural-language brief that gets mapped into those fields

### Outputs

The prototype will show:

- a simple 3D building mass
- derived area and volume metrics
- facade and envelope estimates
- a rough embodied-carbon or material-quantity estimate
- a report-style summary panel
- explicit assumptions and traceability for every computed output

## Why This Is The Right Build

### 1. It matches the real ask

The notes in this repo make the strongest point very clearly:

- this is a **pre-internship proof artifact**
- it exists to help Kalle justify the internship internally
- it should make Erik legible
- it should make a product direction legible

That means the prototype has to be:

- understandable quickly
- strategically relevant
- technically credible
- small enough to finish

This concept fits those constraints.

### 2. It aligns with A.Engineer's public positioning

A.Engineer is publicly framed around:

- civil engineering calculations
- visualizations
- reporting
- transparency and verification

That means the prototype should stay close to:

- engineering logic
- inspectable outputs
- professional workflows

A geometry-only or chat-only demo would miss the point.

### 3. It explores the exact missing layer Kalle was pointing at

The repo notes identify the gap as the bridge between:

- engineering automation on one side
- geometry / model-aware workflows on the other

This prototype directly occupies that gap.

It says:

> here is how early building/project information can become geometric context and engineering outputs inside the same workflow

That is much stronger than building "something with AI and 3D."

### 4. It is small enough to win

A full BIM product would be unrealistic.
A CAD agent in Fusion would send the wrong market signal.
A raw IFC viewer would be too weak.

This concept is the right size:

- one narrow scenario
- one clean story
- one visual layer
- one engineering layer
- one report layer

That is exactly what a persuasive prototype should be.

## What We Are Not Building

### Not a full BIM tool

We are not building:

- editing tools
- collaboration
- model authoring workflows
- discipline-specific authoring depth
- production-grade IFC interoperability

Reason:

That is too large, too slow, and strategically distracting.

### Not a Fusion-first CAD demo

We are not building this inside Fusion.

Reason:

Fusion points toward product design and manufacturing.
The ask in this repo points toward AEC, civil engineering, buildings, infrastructure, model-aware planning, and engineering automation.

If we build in Fusion first, the strongest message becomes:

> Erik has CAD instincts

That is weaker than the message we want:

> Erik can translate geometry and AI instincts into A.Engineer's world

### Not a generic AI copilot

We are not building:

- a chatbot with architecture language
- a concept-only text demo
- a vague "AI suggests designs" interface

Reason:

That would be cheap-looking and strategically weak.
The artifact needs to show concrete reasoning and concrete outputs.

### Not a pure viewer

We are not just loading a model in 3D.

Reason:

A viewer alone demonstrates almost no product judgment.
The engineering output layer is what makes this relevant.

## Exact Product Concept

## Name

**Project Brief -> Massing -> Engineering Summary**

## Promise

Turn early building/project intent into a lightweight geometric representation and a transparent engineering summary.

## Demo story

The demo should feel like this:

1. A user describes a simple building concept.
2. The system structures the input into project parameters.
3. The system generates or loads a corresponding simplified building model.
4. The system derives engineering-facing metrics from that representation.
5. The user can inspect the assumptions behind every result.

## Example scenario

Input:

- "Four-story apartment building"
- rectangular footprint
- approximate width/depth
- floor height assumption
- facade/material assumption

Output:

- 3D massing model
- gross floor area
- gross volume
- facade area estimate
- rough material or carbon proxy
- short report block explaining how the numbers were produced

## Technical Direction

### Frontend

- web application
- browser-based 3D scene
- simple report panel beside or below the model

### Geometry/model layer

- use **That Open** tooling
- use **web-ifc** where IFC support is useful
- start with a very simple model strategy:
  - either load a small IFC sample
  - or generate a simplified mass directly from structured inputs

The second option is likely better for speed in the first pass.

### Computation layer

- deterministic formulas first
- no black-box calculation logic
- every output tied to a visible assumption

### AI layer

- optional and narrow
- only used to convert messy text input into structured fields

If the AI layer makes the prototype less stable or less transparent, it should be removed.

## Why That Open / IFC Is The Best Technical Signal

We should use the open-BIM/browser route because it sends the cleanest message:

- this is about **building-sector geometry**
- this is about **interoperable model context**
- this is about **modern AEC software patterns**
- this is not a manufacturing detour

That does not mean we need deep IFC complexity in v1.
It means we should choose a technical direction that is credible in the AEC context.

## Success Criteria

The prototype succeeds if it makes a reviewer conclude:

1. Erik understands A.Engineer's current world.
2. Erik can extend that world into model-aware workflows.
3. Erik chooses scope intelligently.
4. Erik can build something concrete rather than just talking about ideas.

The prototype fails if the reviewer concludes:

1. this is just a CAD side project
2. this is just a viewer
3. this is just a chatbot
4. this would require a huge product effort before becoming useful

## MVP Scope

### Must have

- one polished demo scenario
- one browser-based 3D representation
- one transparent engineering summary
- one clear assumptions panel
- one concise export/report view

### Nice to have

- short text-to-structured-input flow
- switch between two sample project types
- ability to highlight which geometry drives which quantity

### Out of scope

- multi-user features
- authentication
- file management
- real BIM authoring
- complex IFC editing
- many engineering disciplines
- automated design optimization

## Recommendation

This is the build we should commit to:

**A narrow browser prototype that maps early building intent to a simple geometric model and an inspectable engineering summary, using an AEC-native technical direction rather than a manufacturing CAD direction.**

That is the strongest combination of:

- strategic relevance
- implementation credibility
- demo clarity
- realistic scope

## Immediate Next Step

The next document should be a build spec that defines:

1. the exact demo scenario
2. the exact input schema
3. the exact outputs and formulas
4. the exact UI layout
5. the minimal technical stack for implementation
