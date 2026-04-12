# Core Links

## Core links

- **A.Engineer** - main public site. The public Tyrens project page describes A.Engineer as an agentic AI system for automating civil engineering calculations, visualizations, and reporting.
- **A.Engineer on Tyrens Next** - probably the best single public page for understanding how they frame the product internally and externally.
- **Tyrens** - Swedish site for the parent consultancy context. Tyrens publicly describes itself as working across infrastructure, urban development, building/installations, and sustainability.
- **Tyrens Group** - English group-level site. It describes Tyrens as a consultancy focused on urban development and infrastructure.

## Most relevant external stack Kalle pointed you toward

- **That Open Company** - the clearest external reference Kalle gave. That Open describes itself as providing free and open technology to create software for the AECO sector.
- **That Open Docs** - likely the best starting point. Their docs explicitly frame themselves around helping people create their own BIM software.
- **That Open GitHub** - official repos and current code surface. The org describes itself as open source libraries to create BIM software.
- **That Open Components API** - useful if you want to see the higher-level component surface.
- **IfcLoader tutorial** - directly relevant if the pre-internship demo becomes a browser-based IFC or model viewer/loader.
- **web-ifc repo** - lower-level IFC parsing and writing library from That Open.

## Geometry, computational design, and BIM bridge references

- **Rhino** - official Rhino site. Rhino describes Grasshopper as a visual programming environment tightly integrated with Rhino's 3D modeling tools.
- **Rhino + Grasshopper developer docs** - official developer entry point for Rhino and Grasshopper.
- **Rhino.Inside.Revit** - especially relevant because it is literally a geometry-to-BIM bridge. Rhino describes it as bridging Rhino's free-form modeling and Revit/BIM workflows.
- **Revit** - core Autodesk BIM surface for the building domain. Autodesk describes it as design, documentation, and BIM software used across architects, engineers, and contractors, and explicitly notes connectivity with Rhino.
- **Forma** - Autodesk's early-phase AEC concept and schematic design surface. Autodesk says Forma Site Design is AI-powered for concept design and supports IFC/OBJ plus connections to Revit, Dynamo, and Rhino.

## Context links for the Autodesk reference Kalle made

- **Autodesk press release on acquiring Spacemaker** - this is likely what Kalle was loosely referring to when he mentioned Autodesk buying a Nordic startup for early design work. Autodesk's release says Spacemaker was based in Oslo, Norway, and that the deal was announced in November 2020.
- **Fusion** - relevant mainly because it is your current substrate, not because it sounded like Kalle wanted the prototype inside Fusion. Autodesk positions Fusion as an all-in-one product design and manufacturing platform.

## Open BIM and standards context

- **buildingSMART IFC standard** - useful if the demo touches interoperable building models. buildingSMART describes IFC as a vendor-neutral open standard for digital description of buildings and civil infrastructure.
- **buildingSMART main site** - broader standards and compliance context.

## Practical student-access links

- **Autodesk Education hub** - central student and educator access page. Autodesk says eligible students get one-year free access, renewable while eligible.
- **Fusion for students** - student access for Fusion.
- **Revit for students** - student access for Revit.

## Additional context that matters

The most important correction is this: Kalle was not asking you to show "CADAgent for construction." He was trying to see whether you could translate your AI and geometry instincts into `a.engineer`'s world, which publicly centers on calculations, visualizations, reporting, verification, and engineering workflow automation rather than product CAD.

My read is that That Open was the most implementation-relevant external pointer he gave, because it is explicitly about building AECO software and its docs already expose browser, BIM, and IFC pathways. If you needed a fast, showable prototype before any internship decision, that stack is much closer to his ask than trying to repurpose Fusion directly.

The Rhino, Grasshopper, Revit, and Forma references are best treated as industry reference surfaces, not necessarily as your build target. They show the kinds of geometry-to-BIM and early-stage design workflows that already matter in the AEC world.

One useful factual correction: the "Autodesk bought a Swedish startup" recollection appears off. The closest match is Spacemaker, and Autodesk's own release says Spacemaker was Oslo-based, Norway, not Sweden.

If the prototype needed a common model format, IFC is the most defensible default. That is an inference, but it is strongly supported by the fact that buildingSMART positions IFC as the open standard for built-environment data, and That Open's stack is built directly around IFC loading and handling.

The shortest useful reading order would be: A.Engineer page -> That Open intro -> IfcLoader tutorial -> Rhino.Inside.Revit -> Forma.
