# Architecture

The studio is a static gallery and eight independently installable browser custom elements. The root umbrella imports all eight; a standalone route imports just its own module. No Canvas drawing, museum image, external font, telemetry or data service is fetched by the controls. Canvas draws authored shapes; it does not own the semantic state or replace native input.

~~~mermaid
flowchart TD
  A[Native range, button, or selector] --> B[Validate and normalize an input value]
  B --> C[Update the control's semantic state]
  C --> D[Emit one composed change for an effective user edit]
  C --> E{Reduced motion?}
  E -->|Yes| F[Draw the settled frame]
  E -->|No| G[Animate leading material and follow-through]
  G --> H[Stop frame work at rest]
  P[Programmatic setter] --> B
  P --> Q[Present immediately without a user event]
~~~

## Independent host values

- **Kiln Draft and Quench Bath:** each owns a percentage. Their damper and water animations communicate their own value, not a relationship between controls or a physical reading.
- **Glaze Load and Tile Turn:** step through discrete brush passes and quarter turns respectively. The leading stroke and rotating shadow are decorative confirmations of already-committed state.
- **Slip Reserve and Cobalt Wash:** expose a boolean mask and a named palette choice. Their layers do not alter any other instrument.
- **Kiln Course and Caliper Span:** shelf selection is an independent bitmask; horizontal and vertical jaw positions are separate values.

A host can subscribe to `porcelain-traverse-change` rather than sampling a Canvas frame. Wait for `customElements.whenDefined` before programmatic setup. Setters are silent. For a form, mirror public values into named application fields; these controls aren't form-associated. See the [API](API.md) for bounds, initial attributes, and exact event payloads.

## Deployment and evidence

Pages assembles browser entry points with a `version.json` source marker. Isolated package tests verify register-only-one for each leaf; installing the umbrella registers the studio. A green build and exact live marker are separate from a package listing or tagged archive. See the [release guide](../RELEASE.md) for release checks. Material scenes are illustrative and do not operate, measure or instruct use of a real kiln or quench bath.
