# Verification and release

Check contracts, isolated offline packages, built browser routes, dependency/security review, and all open issues/PRs. Verify exact main CI and Pages success for the same commit. Create a new stable GitHub release and never rewrite stable versions. The GitHub Packages dispatch requires the stable tag, clear queues and successful checks for its exact head; verify package integrity for each target. npmjs.com is independent and requires registry authorization and a separate verification pass. Do not claim public release, npm, or deployed Pages from local tests alone.

## Hosted sequence

1. Verify the desired new version is unused; dispatch `Create verified Porcelain Traverse release` on the current main SHA with the stable version and confirmation of the manual dependency/security review. The workflow rechecks exact CI, Pages SHA and version, issues, and PRs; packs nine tarballs and a browser ZIP, validates checksums, and atomically creates a tag ref at that SHA before creating the release. It refuses historical versions. If the tag exists but the release failed, inspect the exact tag SHA and permissions and recover explicitly; do not move or overwrite it.
2. Dispatch `Publish verified Porcelain Traverse packages` on that exact main. It downloads each release asset, byte-compares the local pack, publishes only a missing version from the absolute release tarball path, and rejects any different integrity for an existing remote version. It checks an authenticated registry install from a fresh npm cache before declaring success.
3. Public npm is not handled by these workflows. Verify separate authorization and npm registry bytes independently.
