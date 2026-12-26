# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| `2.x` (React 19 + Vite 6) | Yes |
| `1.x` (legacy static HTML) | No (superseded) |

## Security Posture

This storefront is a static client-side Single Page Application (SPA) built with React 19 and Vite 6:

- **No backend database or authentication:** No customer passwords, payment credentials, or server-side secrets are stored in this repository or processed by the app.
- **Local persistence only:** The order list is stored solely in the visitor's browser via `localStorage` (`dd_order_list_v2`).
- **Safe outbound links:** Pre-filled WhatsApp order messages are encoded using `encodeURIComponent` before constructing `https://wa.me/` URLs.

## Reporting a Vulnerability

If you discover a security issue (for example, an XSS vector, unsafe dependency, or misconfigured workflow permission), please do **not** open a public issue with exploit details.

Report it privately using either channel:

1. **GitHub Security Advisories:** Open a private advisory under the **Security** tab of `https://github.com/MahdiHbb1/DDweb`.
2. **Email:** Send details and reproduction steps to `order@dpurdjadjan.com` with the subject prefix `[SECURITY]`.

Include:

- Affected file path or component.
- Steps to reproduce or minimal proof of concept.
- Potential impact assessment.

Please allow reasonable time to investigate and ship a fix before public disclosure.
