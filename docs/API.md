# API and integration

Load one module in a browser client (or use the umbrella). Each component emits `porcelain-traverse-change` on an effective user state change. Events bubble and cross the shadow root. Programmatic setters are silent and present the final state immediately. Read or write properties after `customElements.whenDefined` in framework integrations.

| Component | Initial state | Value and event.detail |
| --- | --- | --- |
| [Kiln Draft](../kiln-draft/README.md) | `{"value": 36}` | 0–100 integer percent; emits {value}. |
| [Glaze Load](../glaze-load/README.md) | `{"value": 0}` | 0–100 percent in 20-point increments; emits {value}. |
| [Tile Turn](../tile-turn/README.md) | `{"count": 0}` | 0–3 quarter turns, wraps at each end. Emits {count}. |
| [Slip Reserve](../slip-reserve/README.md) | `{"open": false}` | Boolean open; emits {open}. |
| [Kiln Course](../kiln-course/README.md) | `{"layers": 3}` | Bitmask: 1 upper, 2 middle, 4 lower. Emits {layers}. |
| [Cobalt Wash](../cobalt-wash/README.md) | `{"material": "marine"}` | value is pale, marine or deep; emits {material}. |
| [Caliper Span](../caliper-span/README.md) | `{"yaw": 18, "pitch": 11}` | value {yaw,pitch}; horizontal and vertical integer centimeters 4–24. Emits {yaw,pitch}. |
| [Quench Bath](../quench-bath/README.md) | `{"value": 28}` | 0–100 integer percent; emits {value}. This is an illustrative interface, not kiln or quenching guidance. |

For single-key controls write `element.value` (aliases: Slip Reserve also exposes `open`); Caliper Span takes an object. Initial attributes use each schema key, except Cobalt Wash reads `value` and Slip Reserve uses the presence of `open`. Controls read initial attributes on connection and do not observe mutations. Numeric inputs clamp and round; Glaze Load snaps to increments of 20. Events update your state synchronously; animations are not a promise that an external operation succeeded.

These elements are browser-only and are not form-associated. For an application form mirror values into named fields, handle reset yourself and validate submitted values normally. The shadow structure and Canvas paths are not public APIs.
