import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildApp } from "../../src/app.js";
import { GiteaClient } from "../../src/gitea/client.js";
import { GiteaError } from "../../src/gitea/errors.js";
import { withMockGitea } from "../helpers/mock-gitea.js";
import { config, sessionCookie } from "../helpers/route-session.js";

const repository = { owner: "team", name: "project" };
const issues = Array.from({ length: 53 }, (_, index) => ({
  repository,
  number: 53 - index,
  title: index === 52 ? "目標需求" : "一般工作",
  user: { login: "engineer" },
  state: "open",
  labels: [{ name: "status:in-progress" }],
  created_at: "2026-10-01T00:00:00Z",
  updated_at: "2026-12-28T00:00:00Z",
  html_url: `http://gitea.test/team/project/issues/${53 - index}`,
}));

describe("Gitea 分頁彙整", () => {
  it("每頁上限為 50 時，清單、搜尋、看板與甘特圖都能讀到第二頁的 Issue", async (t) => {
    const app = await buildApp(config);
    t.after(() => app.close());
    const headers = { cookie: `portal_session=${sessionCookie()}` };
    async function get<T>(url: string) {
      const response = await app.inject({ method: "GET", url, headers });
      assert.equal(response.statusCode, 200, url);
      return response.json<T>();
    }

    await withMockGitea(
      ({ url }) => {
        const { pathname, searchParams } = new URL(url);
        const page = Number(searchParams.get("page"));
        if (pathname === "/api/v1/user/repos") {
          return Response.json(page === 1 ? [repository] : []);
        }
        if (pathname === "/api/v1/repos/team/project") {
          return Response.json({ permissions: { pull: true } });
        }
        assert.equal(pathname, "/api/v1/repos/team/project/issues");
        assert.equal(searchParams.get("state"), "all");
        assert.equal(searchParams.get("type"), "issues");
        const size = Math.min(Number(searchParams.get("limit")), 50);
        return Response.json(issues.slice((page - 1) * size, page * size));
      },
      async () => {
        type Items = Array<{ number: number }>;
        const list = await get<{ items: Items }>("/api/issues");
        const search = await get<{ items: Items }>(
          `/api/issues?q=${encodeURIComponent("目標需求")}`,
        );
        const views = [list.items];
        for (const scope of [
          "/api/repositories",
          "/api/repositories/team/project",
        ]) {
          const kanban = await get<{ columns: Array<{ cards: Items }> }>(
            `${scope}/kanban`,
          );
          const gantt = await get<{ issues: Items }>(`${scope}/gantt`);
          views.push(
            kanban.columns.flatMap((column) => column.cards),
            gantt.issues,
          );
        }
        const expected = issues.map((issue) => issue.number).reverse();
        for (const items of views) {
          assert.deepEqual(
            items.map((issue) => issue.number).sort((a, b) => a - b),
            expected,
          );
        }
        assert.deepEqual(
          search.items.map((issue) => issue.number),
          [1],
        );
      },
    );
  });

  it("Repository 第一頁少於請求筆數時仍讀取後續頁面", async () => {
    await withMockGitea(
      ({ url }) => {
        const page = Number(new URL(url).searchParams.get("page"));
        const repos = [repository, { ...repository, name: "another" }];
        return Response.json(repos.slice(page - 1, page));
      },
      async () => {
        const repos = await new GiteaClient("http://gitea.test").repositories();
        assert.deepEqual(
          repos.map((repo) => repo.name),
          ["project", "another"],
        );
      },
    );
  });

  it("Issue 第二頁失敗時拒絕回傳部分結果", async () => {
    await withMockGitea(
      ({ url }) =>
        new URL(url).searchParams.get("page") === "1"
          ? Response.json(issues.slice(0, 50))
          : new Response("unavailable", { status: 503 }),
      async () => {
        const client = new GiteaClient("http://gitea.test");
        await assert.rejects(
          client.repositoryIssuesAllPages(repository),
          (error: unknown) =>
            error instanceof GiteaError && error.status === 503,
        );
      },
    );
  });
});
