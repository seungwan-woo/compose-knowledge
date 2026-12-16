import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { SourceHttpError } from './fetch.js';

const exec = promisify(execFile);

export async function resolveGitHubBranch(repo: string, ref: string): Promise<string> {
  if (!/^[\w-]+\/[\w.-]+$/.test(repo) || /\/(?:\.|\.\.)$/.test(repo)) throw new Error('Invalid GitHub repository');
  if (!/^[\w./-]+$/.test(ref) || ref.includes('..') || ref.endsWith('.') || ref.split('/').some(part => !part || part.startsWith('.') || part.endsWith('.lock'))) throw new Error('Invalid GitHub branch');
  const remote = `https://github.com/${repo}.git`;
  const branch = `refs/heads/${ref}`;
  const { stdout } = await exec('git', ['ls-remote', '--exit-code', '--heads', '--', remote, branch], {
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', LC_ALL: 'C' },
    timeout: 45_000,
  }).catch((error: { stderr?: string }) => {
    if (/The requested URL returned error: 403\s*$/.test(error.stderr ?? '')) throw new SourceHttpError(403, remote);
    throw error;
  });
  const record = stdout.trimEnd();
  const sha = record.slice(0, 40);
  if (!/^[a-f0-9]{40}$/.test(sha) || record !== `${sha}\t${branch}`) {
    throw new Error('Invalid Git branch advertisement');
  }
  return sha;
}
