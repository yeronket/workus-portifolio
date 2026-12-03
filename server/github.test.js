const assert = require('node:assert/strict');
const { buildGithubErrorMessage } = require('./github');

const rateLimitMessage = buildGithubErrorMessage({
  status: 403,
  payload: { message: 'API rate limit exceeded for 127.0.0.1.' },
  hasToken: false,
});

assert.match(rateLimitMessage, /GITHUB_TOKEN/i, 'missing token guidance');
assert.match(rateLimitMessage, /rate limit/i, 'missing rate limit wording');

const notFoundMessage = buildGithubErrorMessage({
  status: 404,
  payload: { message: 'Not Found' },
  hasToken: true,
});

assert.equal(notFoundMessage, 'GitHub user was not found.');

console.log('GitHub error handling checks passed.');
