// Contract tests for the local preview server (server.js).
//
// The server must publish only the site's public pages and assets: never its
// own source, lockfiles, workflow files or repository metadata. Each test
// starts the real server on a free loopback port and talks to it over HTTP.
//
// Express is the server's only dependency. When it is not installed (for
// example in a job that skips `npm ci`), the tests are skipped with a clear
// reason instead of failing.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { request } from 'node:http';
import { createServer } from 'node:net';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

let expressMissing = false;
try {
  await import('express');
} catch {
  expressMissing = 'express is not installed; run `npm ci` to enable the server tests';
}

let server;
let port;

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port: free } = probe.address();
      probe.close(() => resolve(free));
    });
  });
}

// Raw request so the path reaches the server exactly as written (fetch would
// normalise "../" segments before sending them).
function get(path) {
  return new Promise((resolve, reject) => {
    const req = request({ host: '127.0.0.1', port, path, method: 'GET' }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ status: res.statusCode, type: res.headers['content-type'] ?? '', body }));
    });
    req.on('error', reject);
    req.end();
  });
}

before(async () => {
  if (expressMissing) return;
  port = await freePort();
  server = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server did not start within 10 s')), 10_000);
    server.stdout.on('data', (chunk) => {
      if (String(chunk).includes('Jetstream89 preview on')) {
        clearTimeout(timer);
        resolve();
      }
    });
    server.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`server exited early with code ${code}`));
    });
  });
});

after(() => server?.kill());

test('serves the home page as HTML', { skip: expressMissing }, async () => {
  const res = await get('/');
  assert.equal(res.status, 200);
  assert.match(res.type, /^text\/html/);
  assert.match(res.body, /Jetstream89/);
});

test('serves every public page with its content type', { skip: expressMissing }, async () => {
  for (const page of ['schedule.html', 'stories.html', 'atlas.html', 'crew.html', 'merch.html', 'studio.html']) {
    const res = await get(`/${page}`);
    assert.equal(res.status, 200, page);
    assert.match(res.type, /^text\/html/, page);
  }
  const manifest = await get('/manifest.webmanifest');
  assert.equal(manifest.status, 200);
  assert.match(manifest.type, /^application\/manifest\+json/);
});

test('serves static assets', { skip: expressMissing }, async () => {
  const res = await get('/assets/listening-desk.js');
  assert.equal(res.status, 200);
  assert.match(res.body, /export function stationInstant/);
});

test('never exposes source, lockfiles or repository metadata', { skip: expressMissing }, async () => {
  const privatePaths = [
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/bun.lock',
    '/README.md',
    '/metadata.json',
    '/.gitignore',
    '/.github/dependabot.yml',
    '/.github/workflows/pages.yml',
    '/tests/server.test.js',
    '/docs/social/render.mjs',
  ];
  for (const path of privatePaths) {
    const res = await get(path);
    assert.equal(res.status, 404, path);
    assert.match(res.type, /^text\/html/, path);
    assert.doesNotMatch(res.body, /from 'express'|"dependencies"/, path);
  }
});

test('answers unknown routes with the site 404 page', { skip: expressMissing }, async () => {
  const res = await get('/no-such-page.html');
  assert.equal(res.status, 404);
  assert.match(res.body, /<html/i);
});

test('blocks path traversal out of the assets folder', { skip: expressMissing }, async () => {
  for (const path of ['/assets/../server.js', '/assets/%2e%2e/server.js', '/assets/..%2fpackage.json']) {
    const res = await get(path);
    assert.notEqual(res.status, 200, path);
    assert.doesNotMatch(res.body, /from 'express'|"dependencies"/, path);
  }
});
