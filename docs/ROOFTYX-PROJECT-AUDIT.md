# ROOFTYX — Repository & Delivery Audit

Audit snapshot: 2026-12-28. Repository: theattackers03-ops/UrbanFlow. Main commit inspected: 6634d053b630320ba272d6d4e2689d46af654e46.

## Verified project structure
- Three.js + Vite + Capacitor Android application.
- Android application ID: com.thetrackers.rooftyx.
- Main game entry: index.html.
- World streaming: world-streaming.js.
- Living environment: living-city.js.
- Project documentation: docs/ROOFTYX-WORLD-BIBLE.md and docs/ROOFTYX-ROADMAP.md.
- Android build and publishing workflow: .github/workflows/rooftyx-android.yml.
- Pull-request web build and dependency audit workflow: .github/workflows/rooftyx-web-check.yml.

## Checks verified from GitHub Actions
The latest inspected main-branch Android workflow run at audit time was run ID 52016683131. GitHub reported the job and all listed steps as successful, including:
- Dependency installation and Vite production build.
- Resolved Vite/tar version check and npm audit --audit-level=high.
- Capacitor Android project generation and sync.
- APK build.
- APK package/version/signature verification against the preserved signing key.
- APK artifact upload and direct GitHub release publication.
- Request to synchronize the release with The Trackers portal.

This is evidence that the CI pipeline completed. It is not evidence of an on-device gameplay test. The portal-sync step's success means the sync request succeeded; the Cloudflare deployment itself must be checked separately.

## Confirmed limitations and follow-up work
1. **Story scope:** the playable code has a three-objective Cold Rooftops starter sequence and a separate three-step Noah clue chain. The eight-chapter campaign and designed side-mission chains are not fully playable.
2. **Character scope:** Kai Reed is named in the lobby and story text; Samir Haddad is the first named story contact. The complete cast does not yet have unique in-game appearances, dialogue and mission triggers.
3. **External model dependency:** the Android workflow downloads the rigged player GLB during CI. The living-city child and animal models are still requested from external Mint CDN URLs at runtime. Offline-first local bundling is not complete.
4. **World maps:** PR #11 remains a research/planning proposal for scene kits; complete imported residential/commercial district maps are not enabled in gameplay.
5. **Android validation:** no physical-device gameplay, frame-time, memory, thermal or update-over-install test is recorded by this repository audit.
6. **Backend validation:** this repository review does not verify Supabase project policies, deployed schema, auth provider configuration, or live database rules. Those require a separate authenticated Supabase review.
7. **Hosting validation:** a successful portal-sync request does not by itself verify the deployed Cloudflare Pages site or its current APK metadata/download URL.

## PR state checked
- PR #17: merged; it rebased and integrated the living-city pass onto current main.
- PR #13: closed as superseded by PR #17; not merged separately.
- PR #12: merged; waterfront changes are included in current main.
- PR #11: still open and research/planning only; it does not contain enabled imported district scenes.

## Guardrails
- Continue using a feature branch and pull request; do not commit directly to main.
- Keep the existing Android package ID and signing key.
- Do not claim an APK or feature is ready based on a web build alone.
- Do not replace the existing realistic player character or downgrade the visual direction.
- Keep all external asset licenses and attribution records with the files.
- Re-run the dependency audit and production build after code changes, then separately verify Android and hosted-site behavior.
