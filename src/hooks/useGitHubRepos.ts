import { useEffect, useState } from 'react';
import { GITHUB_USERNAME } from '../data/portfolio';

const CACHE_KEY = 'dr-gh-stats-v1';

export function useGitHubRepos(fallback = 22): number {
  const [repos, setRepos] = useState<number>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { public_repos?: number };
        if (typeof parsed.public_repos === 'number') return parsed.public_repos;
      }
    } catch {
      // ignore storage errors
    }
    return fallback;
  });

  useEffect(() => {
    let active = true;
    try {
      if (sessionStorage.getItem(CACHE_KEY)) return;
    } catch {
      // continue fetch
    }

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { public_repos?: number; followers?: number } | null) => {
        if (!active || !data || typeof data.public_repos !== 'number') return;
        setRepos(data.public_repos);
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ public_repos: data.public_repos, followers: data.followers }),
          );
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {
        // silent fallback
      });

    return () => {
      active = false;
    };
  }, []);

  return repos;
}
