export type WebsiteInfo = {
  title?: string;
  description?: string;
  jsonLdBlocks: string[];
  headings: string[];
  navLinks: string[];
  socialLinks: string[];
  candidateSubpageUrl?: string;
  homepageText: string;
  subpageText?: string;
};

const domainRequestTracker = new Map<string, number>();

function normalizeUrl(url: string): URL {
  const parsed = new URL(url);
  if (!parsed.protocol.startsWith("http")) {
    throw new Error("Invalid protocol");
  }

  return parsed;
}

function stripHtml(html: string): string {
  return html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMeta(html: string, name: string): string | undefined {
  const pattern = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']+)["'][^>]*>`, "i");
  const match = html.match(pattern);
  return match?.[1]?.trim();
}

function extractTitle(html: string): string | undefined {
  const match = html.match(/<title>([^<]+)<\/title>/i);
  return match?.[1]?.trim();
}

function extractHeadings(html: string): string[] {
  const matches = [...html.matchAll(/<(h1|h2|h3)[^>]*>(.*?)<\/\1>/gi)];
  return matches.map((match) => stripHtml(match[2])).filter(Boolean).slice(0, 30);
}

function extractLinks(html: string, baseUrl: URL): string[] {
  const matches = [...html.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>/gi)];
  const links: string[] = [];

  for (const match of matches) {
    try {
      const absolute = new URL(match[1], baseUrl).toString();
      links.push(absolute);
    } catch {
      continue;
    }
  }

  return links;
}

function extractJsonLd(html: string): string[] {
  const matches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  return matches.map((match) => match[1].trim()).filter(Boolean).slice(0, 10);
}

function findCandidateSubpage(links: string[], origin: string): string | undefined {
  const keywords = ["leistungen", "services", "produkte", "angebot", "about", "team"];

  return links.find((link) => {
    if (!link.startsWith(origin)) {
      return false;
    }

    const lowered = link.toLowerCase();
    return keywords.some((keyword) => lowered.includes(keyword));
  });
}

async function waitForDomainLimit(hostname: string): Promise<void> {
  const now = Date.now();
  const lastRequest = domainRequestTracker.get(hostname) ?? 0;
  const waitMs = 1000 - (now - lastRequest);

  if (waitMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }

  domainRequestTracker.set(hostname, Date.now());
}

async function fetchWithTimeout(url: string, timeoutMs = 10_000): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      headers: {
        "user-agent": "CompetitorIQ Bot/1.0 (competitive analysis)",
        accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function canFetchPath(url: URL): Promise<boolean> {
  const robotsUrl = `${url.origin}/robots.txt`;

  try {
    const response = await fetchWithTimeout(robotsUrl, 5000);
    if (!response.ok) {
      return true;
    }

    const robots = await response.text();
    const lines = robots.split("\n").map((line) => line.trim());

    let inGlobalSection = false;
    const disallowed: string[] = [];

    for (const line of lines) {
      if (line.toLowerCase().startsWith("user-agent:")) {
        const agent = line.split(":")[1]?.trim().toLowerCase() ?? "";
        inGlobalSection = agent === "*";
      }

      if (inGlobalSection && line.toLowerCase().startsWith("disallow:")) {
        const disallow = line.split(":")[1]?.trim();
        if (disallow) {
          disallowed.push(disallow);
        }
      }
    }

    if (disallowed.includes("/")) {
      return false;
    }

    return !disallowed.some((path) => path.length > 1 && url.pathname.startsWith(path));
  } catch {
    return true;
  }
}

export async function fetchPublicWebsiteInfo(url: string): Promise<WebsiteInfo> {
  const normalized = normalizeUrl(url);

  if (!(await canFetchPath(normalized))) {
    throw new Error("robots.txt disallows crawling this path");
  }

  await waitForDomainLimit(normalized.hostname);
  const homepageResponse = await fetchWithTimeout(normalized.toString());
  if (!homepageResponse.ok) {
    throw new Error(`Website fetch failed with status ${homepageResponse.status}`);
  }

  const homepageHtml = await homepageResponse.text();
  const homepageLinks = extractLinks(homepageHtml, normalized);
  const candidateSubpageUrl = findCandidateSubpage(homepageLinks, normalized.origin);

  let subpageText: string | undefined;

  if (candidateSubpageUrl) {
    try {
      const subpageUrl = new URL(candidateSubpageUrl);
      if (await canFetchPath(subpageUrl)) {
        await waitForDomainLimit(subpageUrl.hostname);
        const subpageResponse = await fetchWithTimeout(candidateSubpageUrl);
        if (subpageResponse.ok) {
          const subpageHtml = await subpageResponse.text();
          subpageText = stripHtml(subpageHtml).slice(0, 10_000);
        }
      }
    } catch {
      // best-effort enrichment only
    }
  }

  const socialLinks = homepageLinks.filter((link) =>
    /(facebook|instagram|linkedin|youtube|x\.com|twitter|tiktok)/i.test(link),
  );

  return {
    title: extractTitle(homepageHtml),
    description: extractMeta(homepageHtml, "description"),
    jsonLdBlocks: extractJsonLd(homepageHtml),
    headings: extractHeadings(homepageHtml),
    navLinks: homepageLinks.slice(0, 40),
    socialLinks: socialLinks.slice(0, 10),
    candidateSubpageUrl,
    homepageText: stripHtml(homepageHtml).slice(0, 10_000),
    subpageText,
  };
}
