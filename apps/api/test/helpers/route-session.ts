import { encodeSession } from "../../src/auth/session.js";
import type { AppConfig } from "../../src/config/env.js";

export const config: AppConfig = {
  giteaBaseUrl: "http://gitea.test",
  oauthClientId: "test-client",
  oauthClientSecret: "fake-secret",
  oauthRedirectUri: "http://portal.test/auth/callback",
  oauthScope: "read:user read:repository read:issue write:issue",
  giteaTimeoutMs: 1000,
  sessionSecret: "test-session-secret-not-for-production",
  sessionIdleTimeoutMs: 600_000,
  sessionAbsoluteTimeoutMs: 3_600_000,
  webOrigin: "http://portal.test",
  port: 3001,
};

export function sessionCookie(absoluteExpiresAt?: number) {
  const now = Date.now();
  return encodeSession(
    {
      version: 2,
      login: "engineer",
      accessToken: "delegated-test-token",
      refreshToken: "refresh-test-token",
      accessTokenExpiresAt: now + 300_000,
      issuedAt: now,
      lastActivityAt: now,
      absoluteExpiresAt:
        absoluteExpiresAt ?? now + config.sessionAbsoluteTimeoutMs,
      csrfToken: "test-csrf",
    },
    config.sessionSecret,
  );
}

export function writeHeaders() {
  return {
    cookie: `portal_session=${sessionCookie()}; portal_csrf=test-csrf`,
    "x-csrf-token": "test-csrf",
  };
}
