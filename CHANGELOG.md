# Changelog

## [0.2.4](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/compare/v0.2.3...v0.2.4) (2026-12-22)


### Bug Fixes

* **outage:** the outage lookup runs without an API key (REA-1287) ([#17](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/issues/17)) ([cf1c83b](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/commit/cf1c83bb745be6d5985614a39e594ec0df2ba4ae))

## [0.2.3](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/compare/v0.2.2...v0.2.3) (2026-12-08)


### Bug Fixes

* **ci:** publish to npm by trusted publishing, no stored token (REA-1885) ([#14](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/issues/14)) ([7f9cc71](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/commit/7f9cc71b8c8d8e097c97a53b1d731d4739fc716b))

## [0.2.2](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/compare/v0.2.1...v0.2.2) (2026-12-08)


### Bug Fixes

* **ci:** publish without actions/setup-node, which the Actions allowlist refuses (REA-1885) ([#12](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/issues/12)) ([502f74a](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/commit/502f74a7d38211602b2d48f902d9a16bd1a1544c))

## [0.2.1](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/compare/v0.2.0...v0.2.1) (2026-12-08)


### Continuous Integration

* the first release is 0.2.1 (REA-1885) ([#5](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/issues/5)) ([e3cdbd7](https://github.com/RealUptimeHQ/n8n-nodes-realuptime/commit/e3cdbd70b63eda296d6edd8595b4e1d7b90c44b6))

## 0.2.0 (2026-11-13)

- Published from GitHub Actions with an npm provenance statement.
- The interface says monitor: the Monitor resource and the Monitor Down
  trigger event. Their stored values stay `check` and `checkDown`, so saved
  workflows keep working.
- The Outage operation names the services RealUptime lists today.
- The credential help links signup and the API key page.

## 0.1.0 (2026-11-05)

First release on npm. The RealUptime node covers checks (create an HTTP check,
get a check's current status region by region, list checks), incidents (list,
newest first) and outages (whether RealUptime's own checks of a popular
service fail right now; no API key needed). The RealUptime Trigger node polls
for a new incident or a check that moves to down. Credentials are a RealUptime
API key.
