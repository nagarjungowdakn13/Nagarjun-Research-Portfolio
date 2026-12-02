// Vercel serverless function: GET /api/leetcode
//
// LeetCode's GraphQL API can't be called from the browser (CORS), so this
// fetches the profile server-side and returns a small JSON summary. The
// response is cached at Vercel's edge for 1 hour and served stale for up to a
// day while it refreshes, so stats stay current without hitting LeetCode on
// every visit.

const USERNAME = 'nagarjunkn';

const QUERY = `
query ($u: String!) {
  matchedUser(username: $u) {
    username
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays }
  }
  allQuestionsCount { difficulty count }
  userContestRanking(username: $u) { rating attendedContestsCount globalRanking topPercentage }
}`;

export async function fetchLeetCode(username = USERNAME) {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
      'User-Agent': 'Mozilla/5.0 (portfolio stats)',
    },
    body: JSON.stringify({ query: QUERY, variables: { u: username } }),
  });
  if (!res.ok) throw new Error(`LeetCode responded ${res.status}`);
  const { data } = await res.json();
  const user = data?.matchedUser;
  if (!user) throw new Error('User not found');

  const solved = Object.fromEntries(
    user.submitStatsGlobal.acSubmissionNum.map((d) => [d.difficulty, d.count])
  );
  const totals = Object.fromEntries(data.allQuestionsCount.map((d) => [d.difficulty, d.count]));
  const contest = data.userContestRanking;

  return {
    username: user.username,
    ranking: user.profile?.ranking ?? null,
    solved: { all: solved.All ?? 0, easy: solved.Easy ?? 0, medium: solved.Medium ?? 0, hard: solved.Hard ?? 0 },
    totals: { all: totals.All ?? 0, easy: totals.Easy ?? 0, medium: totals.Medium ?? 0, hard: totals.Hard ?? 0 },
    streak: user.userCalendar?.streak ?? null,
    activeDays: user.userCalendar?.totalActiveDays ?? null,
    contest: contest
      ? {
          rating: Math.round(contest.rating),
          attended: contest.attendedContestsCount,
          globalRanking: contest.globalRanking,
          topPercentage: contest.topPercentage,
        }
      : null,
    fetchedAt: new Date().toISOString(),
  };
}

// Uses only plain Node response methods so the same handler also runs under
// the Vite dev server (see vite.config.ts).
export default async function handler(_req, res) {
  try {
    const body = await fetchLeetCode();
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.end(JSON.stringify(body));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ error: String(err?.message ?? err) }));
  }
}
