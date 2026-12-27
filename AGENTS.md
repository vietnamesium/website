# Minh Thanh Nguyen’s portfolio

Read [the operations guide](docs/OPERATIONS.md) before editing. It covers content, testing, deployment, backups and rollback. The source is [vietnamesium/website](https://github.com/vietnamesium/website). Work on `main` and use Conventional Commits.

- Preserve the distinction between measured results, model predictions and work in progress.
- Write short, complete sentences in the first person. Avoid decorative separators, slogans and unsupported claims.
- Keep email addresses, phone numbers, private documents and credentials out of the source and generated files. Use only the obfuscated contact note.
- Keep essential content in HTML. Load JavaScript only for the features a page uses. Preserve image dimensions and lazy loading.
- Use the gem layouts. Edit the build hook in `_plugins/portfolio.rb` for page enhancements. Test desktop and mobile layouts after visual changes.
- Edit `ci/site.ts` and run `npm run ci:generate` for workflow changes. Never edit the generated YAML by hand.
- Run the checks in the guide. For theme changes, also run both upgrade audits. Verify the deploy job and the live page before reporting publication.
