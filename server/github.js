function buildGithubErrorMessage({ status, payload, hasToken = false }) {
  const rawMessage = payload?.message || payload?.error || 'Failed to fetch repositories';
  const normalizedMessage = typeof rawMessage === 'string' ? rawMessage.trim() : '';

  if (status === 403 && /rate limit|secondary rate limit/i.test(normalizedMessage)) {
    if (hasToken) {
      return 'GitHub API rate limit reached. Please wait a few minutes and try again.';
    }

    return 'GitHub API rate limit reached. Add a GITHUB_TOKEN in server/.env to continue.';
  }

  if (status === 404 || /not found/i.test(normalizedMessage)) {
    return 'GitHub user was not found.';
  }

  if (status === 401 || /bad credentials|unauthorized/i.test(normalizedMessage)) {
    return 'GitHub API authorization failed. Check your GITHUB_TOKEN value.';
  }

  return normalizedMessage || 'Failed to fetch repositories from GitHub.';
}

module.exports = {
  buildGithubErrorMessage,
};
