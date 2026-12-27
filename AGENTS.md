# Minh's website

This is Minh Thanh Nguyen's personal al-folio site, owned by windsornguyen.
Keep edits scoped to content, configuration, and the Hollywood deployment workflow.

- Preserve facts and qualifications from Minh's source material. Do not invent achievements or turn predictions into measured results.
- Keep phone numbers, private source documents, and local preparation files out of the published site.
- Edit _pages, _projects, _data, assets, and _config.yml for site changes. Theme runtime lives in the versioned gems; prefer configuration over local overrides.
- Edit ci/site.ts for deployment changes, then run npm run ci:generate. Never hand-edit generated workflow YAML.
- Run npm run typecheck, npm run ci:check, npm run lint:prettier, npm run lint:style-contract, JEKYLL_ENV=production npm run build, and npm test.
- For theme/dependency changes, also run bundle exec al-folio upgrade audit and bundle exec al-folio upgrade overrides audit.
- Check the rendered site at desktop and mobile sizes after visual changes.
- The site uses a root base path for Cloudflare Pages. Deployment stays disabled until SITE_DEPLOY_ENABLED is set to true after account setup. Guides in docs/ describe upstream template features.
