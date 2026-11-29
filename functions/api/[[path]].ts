// Cloudflare Pages Functions: /api/* handler
export interface Env {
  // D1 database binding (configured in wrangler.toml)
  DB: D1Database;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const pathname = url.pathname;

  // 1. Simple health check: GET /api/health
  if (pathname === "/api/health") {
    return new Response(JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  // 2. Login API: POST /api/login -> authenticate user with USER_PROFILE table
  if (pathname === "/api/login" && context.request.method === "POST") {
    try {
      const data = (await context.request.json()) as { USER_ID?: string; PASSWORD?: string };
      const userId = data.USER_ID?.trim();
      const password = data.PASSWORD?.trim();

      if (!userId || !password) {
        return new Response(
          JSON.stringify({ success: false, message: "아이디와 비밀번호를 모두 입력해주세요." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Query USER_PROFILE table in Cloudflare D1
      const stmt = context.env.DB.prepare(
        "SELECT USER_ID, USER_NAME, IS_CHILD, PARENT_ID FROM USER_PROFILE WHERE USER_ID = ? AND PASSWORD = ?"
      ).bind(userId, password);

      const user = await stmt.first();

      if (user) {
        return new Response(
          JSON.stringify({
            success: true,
            message: "로그인 성공",
            user: {
              USER_ID: user.USER_ID,
              USER_NAME: user.USER_NAME,
              IS_CHILD: user.IS_CHILD,
              PARENT_ID: user.PARENT_ID
            }
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      } else {
        return new Response(
          JSON.stringify({ success: false, message: "아이디 또는 비밀번호가 올바르지 않습니다." }),
          { status: 401, headers: { "Content-Type": "application/json" } }
        );
      }
    } catch (e) {
      return new Response(
        JSON.stringify({ success: false, error: (e as Error).message }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  // 3. Reading Log API: /api/reading-log
  if (pathname === "/api/reading-log") {
    if (context.request.method === "GET") {
      try {
        const stmt = context.env.DB.prepare("SELECT * FROM READING_LOG ORDER BY CREATED_AT DESC");
        const rows = await stmt.all();
        return new Response(JSON.stringify(rows), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: (e as Error).message }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }
    if (context.request.method === "POST") {
      try {
        const data = (await context.request.json()) as any;
        const stmt = context.env.DB.prepare(`INSERT INTO READING_LOG (USER_ID, ISBN, COMPLETED_DATE, LOG_TYPE, LANG_TYPE, RATING, REVIEW, START_PAGE, END_PAGE, CREATED_AT)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', 'localtime'))`);
        await stmt.bind(
          data.USER_ID,
          data.ISBN,
          data.COMPLETED_DATE,
          data.LOG_TYPE,
          data.LANG_TYPE || data.LANG || 'KO',
          data.RATING,
          data.REVIEW,
          data.START_PAGE,
          data.END_PAGE
        ).run();
        return new Response(JSON.stringify({ success: true }), {
          status: 201,
          headers: { "Content-Type": "application/json" }
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: (e as Error).message }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }
    }
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  // Fallback for unimplemented /api/* routes
  return new Response(JSON.stringify({ error: "API route not found" }), {
    status: 404,
    headers: { "Content-Type": "application/json" }
  });
};
