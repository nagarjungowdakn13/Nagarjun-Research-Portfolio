// Vercel serverless function: GET /api/github
//
// Fetches the GitHub profile and repositories server-side and returns a small
// summary. Cached at Vercel's edge for 30 minutes (served stale for up to a
// day while refreshing), so every visitor sees fresh numbers without each one
// spending GitHub's 60-requests-per-hour anonymous limit.
//
// Optional: set a GITHUB_TOKEN environment variable in Vercel (a fine-grained
// token with no extra permissions is enough) to raise the limit to 5,000/hour.

const USERNAME = 'nagarjungowdakn13';

async function gh(path) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-stats' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub responded ${res.status} for ${path}`);
  return res.json();
}

export async function fetchGitHub(username = USERNAME) {
  const user = await gh(`/users/${username}`);
  const repos = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await gh(`/users/${username}/repos?per_page=100&page=${page}&sort=updated`);
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  const own = repos.filter((r) => !r.fork);
  const langCounts = {};
  for (const r of own) if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
  const total = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;

  return {
    avatarUrl: user.avatar_url,
    name: user.name || username,
    bio: user.bio,
    htmlUrl: user.html_url,
    publicRepos: user.public_repos,
    followers: user.followers,
    following: user.following,
    totalStars: own.reduce((s, r) => s + (r.stargazers_count || 0), 0),
    totalForks: own.reduce((s, r) => s + (r.forks_count || 0), 0),
    topLanguages: Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) })),
    fetchedAt: new Date().toISOString(),
  };
}

export default async function handler(_req, res) {
  try {
    const body = await fetchGitHub();
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
    res.end(JSON.stringify(body));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ error: String(err?.message ?? err) }));
  }
}
