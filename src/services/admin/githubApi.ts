/**
 * Lightweight GitHub Contents API client for PACE Studio (`/studio`).
 * Uses the user's own GitHub Fine-grained token (never hardcoded, never sent
 * to any third-party server).
 */

const GITHUB_OWNER = 'ayariayariamir21-bot';
const GITHUB_REPO = 'pace-magazine-';
const GITHUB_BRANCH = 'main';
const API_BASE = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`;

export interface GithubFileResult<T> {
  data: T;
  sha: string;
}

export interface GithubUserInfo {
  login: string;
  avatarUrl: string;
}

function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary);
}

function decodeBase64Utf8(base64: string): string {
  const cleaned = base64.replace(/\s/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

export async function verifyGithubToken(token: string): Promise<GithubUserInfo> {
  const [userRes, repoRes] = await Promise.all([
    fetch('https://api.github.com/user', { headers: authHeaders(token) }),
    fetch(API_BASE, { headers: authHeaders(token) }),
  ]);

  if (!userRes.ok) {
    throw new Error('Token GitHub invalide ou expiré.');
  }
  if (!repoRes.ok) {
    throw new Error(`Accès refusé au dépôt ${GITHUB_OWNER}/${GITHUB_REPO}.`);
  }

  const user = (await userRes.json()) as { login: string; avatar_url: string };
  return { login: user.login, avatarUrl: user.avatar_url };
}

export async function getRepoJson<T>(
  filePath: string,
  token: string,
): Promise<GithubFileResult<T>> {
  const res = await fetch(
    `${API_BASE}/contents/${filePath}?ref=${GITHUB_BRANCH}`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (!res.ok) {
    throw new Error(`Impossible de lire ${filePath} (HTTP ${res.status}).`);
  }
  const json = (await res.json()) as { content: string; sha: string };
  const text = decodeBase64Utf8(json.content);
  return {
    data: JSON.parse(text) as T,
    sha: json.sha,
  };
}

export async function putRepoJson<T>(
  filePath: string,
  data: T,
  sha: string,
  commitMessage: string,
  token: string,
): Promise<string> {
  const content = `${JSON.stringify(data, null, 2)}\n`;
  const res = await fetch(`${API_BASE}/contents/${filePath}`, {
    method: 'PUT',
    headers: {
      ...authHeaders(token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: commitMessage,
      content: encodeBase64Utf8(content),
      sha,
      branch: GITHUB_BRANCH,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Échec du commit sur ${filePath} (HTTP ${res.status}). ${errText.slice(0, 120)}`,
    );
  }
  const result = (await res.json()) as { content: { sha: string } };
  return result.content.sha;
}

export async function putRepoBinary(
  filePath: string,
  base64Content: string,
  commitMessage: string,
  token: string,
): Promise<string> {
  // Check if file exists to get sha for overwriting (404 is normal for new files)
  let existingSha: string | undefined;
  const checkRes = await fetch(
    `${API_BASE}/contents/${filePath}?ref=${GITHUB_BRANCH}`,
    { headers: authHeaders(token), cache: 'no-store' },
  );
  if (checkRes.ok) {
    const existing = (await checkRes.json()) as { sha?: string };
    existingSha = existing.sha;
  }

  const body: Record<string, unknown> = {
    message: commitMessage,
    content: base64Content,
    branch: GITHUB_BRANCH,
  };
  if (existingSha) {
    body.sha = existingSha;
  }

  const res = await fetch(`${API_BASE}/contents/${filePath}`, {
    method: 'PUT',
    headers: {
      ...authHeaders(token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Échec de l’upload sur ${filePath} (HTTP ${res.status}). ${errText.slice(0, 120)}`,
    );
  }
  const result = (await res.json()) as { content: { sha: string } };
  return result.content.sha;
}
