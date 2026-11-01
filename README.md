# Persevere Precision

A complete corporate website using Next.js App Router, strict TypeScript, Tailwind CSS, Motion, Lucide, Radix, React Hook Form, and Zod. All six requested pages are implemented. Product interfaces are original HTML/CSS compositions with clearly labeled synthetic data.

## Development

Requires Node.js 20.9 or newer (Node 24 used during development).

```sh
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Visit http://localhost:3000. No database, account, or third-party tracking is required. Fonts are locally bundled, licensed Manrope variable files, served through `next/font/local`. No runtime font CDN requests.

## Production

```sh
pnpm typecheck
pnpm build
pnpm start
```

Deploy as a Node.js Next.js application on a compatible host. The contact API needs a server runtime: do not use a static-only export. The canonical production domain is `https://persevereprecision.com` in the metadata, sitemap, robots, and structured data. Publishing and domain/DNS configuration are separate from the local implementation.

The repo ships a production Docker/Caddy/GitHub Actions deployment stack. See [docs/deployment.md](docs/deployment.md) for the one-time VPS setup and the required GitHub secrets. Deploys only run automatically on a push to `main`.

## Contact delivery

Set `CONTACT_WEBHOOK_URL` to your own server-side HTTPS endpoint in the host’s environment, optionally with `CONTACT_WEBHOOK_TOKEN` for bearer authentication. Restart the server after configuration changes. The page determines availability on every request.

The endpoint receives a JSON POST with `name`, `email`, `company`, `interest` (`general`, `hrms`, `cpms`, or `ai`), `phone`, `message`, `source`, and `submittedAt`. CPMS inquiries also include `practiceType` and numeric `providerCount`.

A 2xx response acknowledges acceptance. The website announces success only after that response. Configure the destination to return 2xx only once it has accepted the inquiry for delivery. Redirects are rejected. Timeout is 10 seconds. Invalid, absent, or failed configuration never produces a false success message. The interface preserves entered values on failure. Missing configuration visibly disables delivery. Do not put secrets in `NEXT_PUBLIC_` variables.

The API validates data, rejects mismatched browser origins, enforces a request body limit, and does not expose upstream errors. Configure your host’s request limits and abuse protection for your expected traffic. No inquiries are stored in this application. The form asks visitors not to include sensitive patient information.

## Essential checks

```sh
pnpm build
pnpm test:e2e
```

Playwright uses installed Google Chrome by default. Alternatively run `npx playwright install chromium` and set `PLAYWRIGHT_BROWSER_CHANNEL=chromium`. The suite starts production servers on ports 3000 and 3001. Port 3000 verifies the unconfigured contact state; port 3001 enables the form with an inactive local destination, with requests intercepted by browser tests. No real inquiry is sent.

Coverage includes all routes, metadata, product links, mobile overflow, keyboard menus and tabs, CPMS sample flow, tour controls, comparison controls, module disclosures, reduced motion, API validation, truthful delivery states, and automated accessibility checks. Browser delivery simulations do not verify an actual business webhook.

## Project structure

- `src/app`: server-rendered routes, metadata, social image, and contact API.
- `src/components`: shared navigation/footer, UI, synthetic product visuals, bounded client interactions, and the contact form.
- `src/lib/contact-schema.ts`: shared validation, safe for client imports.
- `src/lib/contact-delivery.ts`: server-side delivery configuration.
- `src/app/globals.css`: design tokens, responsive composition, and product visuals.
- `public/brand`: optimized SVG versions of the supplied PP monogram.
- `public/fonts`: self-hosted Manrope and its SIL Open Font License.
- `tests`: meaningful browser and form-delivery checks.

See [design-system.md](docs/design-system.md) for token and component guidance, and [verification.md](docs/verification.md) for the verification record.

## Product and business facts

Enterprise HRMS links to `https://perseverehcm.com/`. CPMS remains in private preview and has no public service URL. AI agents and automation are presented as custom solutions with proposed use cases. CPMS implemented and planned AI features are separated. Security wording is limited to the supplied safeguards. No customer claims, invented history, pricing, contact email, office address, booking service, or legal policy is published.

Missing business configuration: actual contact delivery endpoint and optional token; final legal policy content if required by the organization. The supplied raster logo was visually redrawn into transparent SVG assets, retaining the PP structure with simplified, consistent strokes. No real product screenshots were supplied, so all previews are labeled illustrations.

## Official implementation references

- [Next.js App Router installation](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js font optimization](https://nextjs.org/docs/app/getting-started/fonts)
- [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Tailwind CSS Next.js setup](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [Motion reduced-motion hook](https://motion.dev/docs/react-use-reduced-motion)
- [React Hook Form resolvers](https://github.com/react-hook-form/resolvers)
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)

The compatible stable 5.x resolver is used because the 6.0 release’s optional Effect peer dependencies conflict under npm’s dependency resolution. Installed versions are locked in `pnpm-lock.yaml`.
