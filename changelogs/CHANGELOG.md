# ALGO Platform Changelog

All notable changes to the ALGO workspace builder platform will be documented in this file.

## [v1.2.0] - 2026-04-23 — Modular Plugin Engine & Official Release Versioning

### Added
- **Modular Skinning Engine**: Built a completely decoupled "Appearance & Skins" dashboard module (`agent_themes`) — extracted from core `Agent` settings into a standalone plug-and-play panel.
- **Plug-and-Play Architecture**: Introduced dynamic discovery of `ext/panels/*.yaml` dashboard extensions. Any module dropping a YAML manifest is auto-injected into the Dashboard.
- **Intelligent Background Masking**: Added a heuristic parser for SVGs and PNG/WEBP raster assets to strip rigid backgrounds and render avatars gracefully.
- **Persistent Avatar Storage**: Custom skins now persist in `~/conf/appearance.yaml` automatically.
- **LLM Template System**: Added a `.templates/` folder with `llm_module_generator_prompt.md` — a meta-prompt enabling any LLM to generate fully compliant ALGO plug-and-play modules. The prompt includes Layer intelligence (L0/L1/L2) so the LLM auto-determines the correct installation path from the user's intent.
- **Changelogs Folder**: Added `changelogs/CHANGELOG.md` to formally track the evolution of the ALGO platform.

### Changed
- **Agent UI Cleanup**: Surgically extracted the hardcoded "Appearance" card from the core `Agent` settings page to promote modularity.
- **Login & Enter Tagline**: Updated the login page and desktop launcher tagline from *"The AI agent that builds your space. Right in the browser."* to *"Your personal AI engineer. Building the ultimate workspace. Live in your browser."*
- **Official Version Bump**: Bumped `package.json` version from `0.36.0` to `1.0.0` and created the `v1.0.0` git tag. The server-side `resolveProjectVersion` function now reads the git tag and displays `v1.0.0` in the login/enter page footer.
- **README.md Template Guide**: Updated `.templates/README.md` to document the AI layer classification workflow — LLMs now explicitly state whether a module is L0, L1, or L2 before generating code.

---

## [v1.1.0] - Rebrand & UI Enhancements

### Added
- **Rebrand to ALGO**: Completely rebranded the project from "Space Agent" to "Algo: workspace builder agent by AlgoTech Builds".
- **Prompt-Budget UI**: Added visual tracking for prompt budgets & agent-chat integrations.
- **User Crypto Module**: Added `user_crypto` support and enhanced browser buffer checks for secure local key wrapping.
- **Hosted Share Integration**: Added persistent state-versioning and updated hosted-share login workflows.
- **Animated Banners**: Introduced new branded Algo banner images and animated SVGs to the `README`.

### Changed
- Refined desktop updater NSIS handoffs and hardened installer-side process waits.
- Improved the Admin Tab to be responsive against overflow and enhanced general browser UI.

---

## [v1.0.0] - Initial ALGO Core Features

### Added
- **Browser-First Runtime**: Fully functional browser runtime leveraging `app/L0`, `L1`, and `L2` customware layers.
- **Web Browsing & Context API**: Introduced `web_browsing` module and agent context injection API.
- **Clustered Worker Runtime**: Added clustered HTTP workers and state versioning.
- **Zero-Downtime Supervisor**: Implemented `node space supervise` for seamless zero-downtime reloads.
- **Time Travel**: Added a rollback API and an Admin Time Travel tab to manage `git` histories for L1 and L2 customware.
- **Memory Module**: Added native skill discovery and long-term agent memory storage.
- **AppImage & Windows Support**: Finalized packaged auth storage, metadata rewriting, and staging for cross-platform desktop releases.

### Fixed
- Fixed AppImage write paths for Linux distributions.
- Stabilized Windows updater architecture and metadata staging.

---

*Note: This changelog is maintained to track the evolution of ALGO's workspace engine. Update this file in the same session as any significant code change.*
