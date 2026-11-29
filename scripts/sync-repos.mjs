import { writeFileSync } from "node:fs";

const username = process.env.GITHUB_USERNAME || "abirboss8055";
const token = process.env.GITHUB_TOKEN || "";

function formatTitle(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function cleanHomepage(homepage) {
  if (!homepage || typeof homepage !== "string") return null;
  const trimmed = homepage.trim();
  if (!trimmed) return null;
  const mdMatch = trimmed.match(/\((https?:\/\/[^)]+)\)/);
  if (mdMatch) return mdMatch[1];
  return /^https?:\/\//i.test(trimmed) ? trimmed : null;
}

function classifyRepo(repo) {
  const text = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
  if (
    text.includes("serverless") ||
    text.includes("github actions") ||
    text.includes("automation") ||
    text.includes("uptime") ||
    text.includes("pipeline") ||
    text.includes("radar") ||
    text.includes("scout") ||
    text.includes("chronocast")
  ) {
    return "automation";
  }
  if (
    repo.language === "TypeScript" ||
    repo.language === "JavaScript" ||
    repo.language === "PHP"
  ) {
    return "app";
  }
  return "frontend";
}

async function main() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${username}-portfolio-sync`
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const url = `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const rawRepos = await res.json();
  const formatted = rawRepos
    .filter((repo) => !repo.fork && repo.name.toLowerCase() !== `${username.toLowerCase()}.github.io`)
    .map((repo) => ({
      name: repo.name,
      title: formatTitle(repo.name),
      language: repo.language || "Web",
      category: classifyRepo(repo),
      description:
        repo.description && repo.description.trim()
          ? repo.description.trim()
          : `Public ${repo.language || "web"} repository on GitHub.`,
      repoUrl: repo.html_url,
      liveUrl: cleanHomepage(repo.homepage)
    }));

  writeFileSync("repos.json", JSON.stringify(formatted, null, 2) + "\n", "utf8");
  console.log(`Synced ${formatted.length} repositories to repos.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
