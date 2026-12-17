// app.config.js adds what this build is to app.json's settings, for the version line on Me:
// Cloudflare Pages sets CF_PAGES_COMMIT_SHA while building; local builds say "local".
module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    build: {
      commit: (process.env.CF_PAGES_COMMIT_SHA ?? process.env.GITHUB_SHA ?? '').slice(0, 7) || 'local',
      builtAt: new Date().toISOString(),
    },
  },
});
