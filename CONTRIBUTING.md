# Contributing

Keep each instrument independently importable and testable. Preserve existing element names, property bounds, events, native keyboard input, reduced-motion outcomes and scoped package paths. Maintain attribution and only add original or properly licensed assets.

## Test the state and motion independently

Start in a standalone route, then use the full studio. Compare the public property and event payload with the rendered transition. A brush leads the deposited glaze; a damper moves before the heat illustration. In either case semantic state must not wait for the effect to finish. Kiln shelves and the two caliper axes should remain independently selectable. Repeat with keyboard, touch and reduced motion.

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
CHROME_PATH=/path/to/chromium npm run test:browser
~~~

Run the browser test against the built routes. Keep one changed file per meaningful commit. For a motion change attach actual lead/contact/settled captures. For a bug, include the exact route, revision, input sequence, expected state and result. Test cases and demos use fictional values and are not practical kiln guidance.

See [support](SUPPORT.md), [accessibility](ACCESSIBILITY.md) and [release checks](RELEASE.md). Report confidential issues through [SECURITY.md](SECURITY.md) instead of a public issue. Local packaging or tests do not publish a release.
