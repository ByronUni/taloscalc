// Exact Arknights: Endfield numerical mechanics (verified Dec 2026)

export const SANITY_REGEN_SECONDS = 432; // 7m 12s per 1 Sanity (200 / 24h)
export const SANITY_PER_DAY = 200;
export const SANITY_MIN_CAP = 125;
export const SANITY_MAX_CAP = 360;

export const OROBERYL_PER_PULL = 500;
export const ORIGEOMETRY_TO_OROBERYL = 75;
export const BASE_6STAR_RATE = 0.008;
export const SOFT_PITY_START = 65; // pull 66 gets +5%
export const SOFT_PITY_STEP = 0.05;
export const HARD_PITY_6STAR = 80;
export const FEATURED_SPARK_CAP = 120; // does NOT carry over
export const TOKEN_MILESTONE = 240;

export const ARSENAL_TICKETS_PER_ISSUE = 1980; // 10 weapon drops per Issue
export const WEAPON_DROPS_PER_ISSUE = 10;
export const WEAPON_6STAR_ISSUE_PITY = 4; // 40 weapon drops
export const WEAPON_FEATURED_ISSUE_PITY = 8; // 80 weapon drops
export const WEAPON_BASE_6STAR_RATE_PER_DROP = 0.04; // 4.0% per individual weapon drop
export const WEAPON_FEATURED_SHARE = 0.25;
export const URGENT_RECRUITMENT_THRESHOLD = 30;
export const URGENT_RECRUITMENT_PULLS = 10;

export function get6StarRateAtPity(pityBeforePull: number): number {
  const pullNumber = pityBeforePull + 1;
  if (pullNumber >= HARD_PITY_6STAR) return 1.0;
  if (pullNumber <= SOFT_PITY_START) return BASE_6STAR_RATE;
  return Math.min(1.0, BASE_6STAR_RATE + (pullNumber - SOFT_PITY_START) * SOFT_PITY_STEP);
}

/**
 * Exact DP probability of obtaining at least 1 featured 6-star operator
 * on a Chartered Headhunting banner within `pulls` pulls, starting from:
 * - `currentPity`: 0..79 (carries over across banners)
 * - `bannerPullsDone`: 0..119 (does NOT carry over; 120th pull guarantees featured if not obtained yet)
 */
export function calculateFeaturedProbability(
  pulls: number,
  currentPity: number,
  bannerPullsDone: number,
  includeUrgent30: boolean = true
): {
  probFeatured: number;
  probAny6Star: number;
  pullsToHardSpark: number;
  expectedFeaturedPulls: number;
  urgentTriggered: boolean;
} {
  const clampedPity = Math.max(0, Math.min(HARD_PITY_6STAR - 1, Math.floor(currentPity)));
  const clampedBanner = Math.max(0, Math.min(FEATURED_SPARK_CAP - 1, Math.floor(bannerPullsDone)));
  const totalPulls = Math.max(0, Math.min(600, Math.floor(pulls)));
  const pullsToHardSpark = Math.max(0, FEATURED_SPARK_CAP - clampedBanner);

  // Track distribution over pity state (0..79) conditioned on NOT having gotten featured yet
  let dp = new Float64Array(HARD_PITY_6STAR);
  dp[clampedPity] = 1.0;

  // Track probability of NOT getting ANY 6-star
  let probNoAny6Star = 1.0;
  let pityNoAny = clampedPity;

  for (let i = 1; i <= totalPulls; i++) {
    const bannerCountNow = clampedBanner + i;

    // Any 6-star tracking
    if (probNoAny6Star > 0) {
      const rAny = get6StarRateAtPity(pityNoAny);
      probNoAny6Star *= 1 - rAny;
      pityNoAny = Math.min(HARD_PITY_6STAR - 1, pityNoAny + 1);
    }

    // Hard 120-pull spark guarantees featured on exact 120th banner pull
    if (bannerCountNow >= FEATURED_SPARK_CAP) {
      dp.fill(0);
      break;
    }

    const nextDp = new Float64Array(HARD_PITY_6STAR);
    for (let p = 0; p < HARD_PITY_6STAR; p++) {
      const mass = dp[p];
      if (mass === 0) continue;
      const rate6 = get6StarRateAtPity(p);
      // Case 1: no 6-star -> pity increments
      if (rate6 < 1.0) {
        nextDp[p + 1] += mass * (1 - rate6);
      }
      // Case 2: 6-star drops -> 50% featured (done!), 50% off-banner (pity resets to 0)
      nextDp[0] += mass * rate6 * 0.5;
    }
    dp = nextDp;
  }

  let probNotFeatured = 0;
  for (let p = 0; p < HARD_PITY_6STAR; p++) probNotFeatured += dp[p];

  // 30-pull Urgent Recruitment: standalone free 10-pull at base 0.8% (50/50 featured), does NOT advance pity/spark
  const urgentTriggered =
    includeUrgent30 &&
    clampedBanner < URGENT_RECRUITMENT_THRESHOLD &&
    clampedBanner + totalPulls >= URGENT_RECRUITMENT_THRESHOLD;

  if (urgentTriggered) {
    probNotFeatured *= Math.pow(1 - BASE_6STAR_RATE * 0.5, URGENT_RECRUITMENT_PULLS);
    probNoAny6Star *= Math.pow(1 - BASE_6STAR_RATE, URGENT_RECRUITMENT_PULLS);
  }

  // Compute expected pulls needed from current state to get featured (base banner pulls)
  let expDp = new Float64Array(HARD_PITY_6STAR);
  expDp[clampedPity] = 1.0;
  let expectedPulls = 0;
  for (let step = 1; step <= pullsToHardSpark; step++) {
    let alive = 0;
    for (let p = 0; p < HARD_PITY_6STAR; p++) alive += expDp[p];
    expectedPulls += alive;
    if (clampedBanner + step >= FEATURED_SPARK_CAP) break;
    const next = new Float64Array(HARD_PITY_6STAR);
    for (let p = 0; p < HARD_PITY_6STAR; p++) {
      const m = expDp[p];
      if (m === 0) continue;
      const r = get6StarRateAtPity(p);
      if (r < 1.0) next[p + 1] += m * (1 - r);
      next[0] += m * r * 0.5;
    }
    expDp = next;
  }

  return {
    probFeatured: Math.max(0, Math.min(1, 1 - probNotFeatured)),
    probAny6Star: Math.max(0, Math.min(1, 1 - probNoAny6Star)),
    pullsToHardSpark,
    expectedFeaturedPulls: expectedPulls,
    urgentTriggered,
  };
}

/**
 * Exact drop-by-drop Markov DP for Arsenal Exchange weapon banner:
 * - Each Issue = 10 weapon drops (1,980 Arsenal Tickets)
 * - 4.0% base 6-star rate per individual weapon drop
 * - Hard 6-star pity at 40 drops (4 Issues)
 * - Featured PU share = 25% on non-guarantee 6-stars
 * - Hard featured PU guarantee at 80 drops (8 Issues)
 */
export function calculateArsenalWeaponOdds(
  issuesAvailable: number,
  issuesDoneOnBanner: number,
  issuesSinceLast6Star: number
): {
  probFeatured: number;
  issuesToFeaturedGuarantee: number;
  ticketsToFeaturedGuarantee: number;
  issuesToNext6Star: number;
} {
  const doneIssues = Math.max(0, Math.min(WEAPON_FEATURED_ISSUE_PITY - 1, Math.floor(issuesDoneOnBanner)));
  const pityIssues = Math.max(0, Math.min(WEAPON_6STAR_ISSUE_PITY - 1, Math.floor(issuesSinceLast6Star)));
  const availIssues = Math.max(0, Math.min(20, Math.floor(issuesAvailable)));

  const issuesToFeaturedGuarantee = Math.max(0, WEAPON_FEATURED_ISSUE_PITY - doneIssues);
  const issuesToNext6Star = Math.max(1, WEAPON_6STAR_ISSUE_PITY - pityIssues);

  const dropPityCap = WEAPON_6STAR_ISSUE_PITY * WEAPON_DROPS_PER_ISSUE; // 40
  const dropFeaturedCap = WEAPON_FEATURED_ISSUE_PITY * WEAPON_DROPS_PER_ISSUE; // 80
  const doneDrops = doneIssues * WEAPON_DROPS_PER_ISSUE;
  const startPityDrops = pityIssues * WEAPON_DROPS_PER_ISSUE;
  const totalDrops = availIssues * WEAPON_DROPS_PER_ISSUE;

  let dp = new Float64Array(dropPityCap);
  dp[startPityDrops] = 1.0;

  for (let i = 1; i <= totalDrops; i++) {
    if (doneDrops + i >= dropFeaturedCap) {
      dp.fill(0);
      break;
    }
    const next = new Float64Array(dropPityCap);
    for (let p = 0; p < dropPityCap; p++) {
      const mass = dp[p];
      if (mass === 0) continue;
      const hit6 = p + 1 >= dropPityCap ? 1.0 : WEAPON_BASE_6STAR_RATE_PER_DROP;
      if (hit6 < 1.0) {
        next[p + 1] += mass * (1 - hit6);
      }
      // 25% featured (success), 75% off-banner 6-star (pity resets to 0)
      next[0] += mass * hit6 * (1 - WEAPON_FEATURED_SHARE);
    }
    dp = next;
  }

  let probNotFeatured = 0;
  for (let p = 0; p < dropPityCap; p++) probNotFeatured += dp[p];

  return {
    probFeatured: Math.max(0, Math.min(1, 1 - probNotFeatured)),
    issuesToFeaturedGuarantee,
    ticketsToFeaturedGuarantee: issuesToFeaturedGuarantee * ARSENAL_TICKETS_PER_ISSUE,
    issuesToNext6Star,
  };
}

export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return "00h 00m 00s";
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
}
