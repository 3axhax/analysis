// Build the actual optimized client against the local dev API. This is not a
// production deployment and never reads patient results or database credentials.
import { spawnSync } from 'node:child_process';
const result = spawnSync('npm', ['run', 'build'], {
  cwd: new URL('../', import.meta.url),
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_BASE_API_URL: 'http://localhost:5050',
    ARTICLE_CATALOG_URL: 'http://127.0.0.1:5050/analysisType?view=articles',
    ARTICLE_CATALOG_FILE: '',
    REQUIRE_ARTICLE_CATALOG: '1',
  },
});
process.exit(result.status ?? 1);
