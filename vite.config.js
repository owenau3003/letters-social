import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

function taoMiddlewareJson(routePath, relativeFilePath, validateFn, maxBytes = 10 * 1024 * 1024) {
  const filePath = path.resolve(process.cwd(), relativeFilePath);
  const normalizedSuffix = `/${relativeFilePath.replace(/\\/g, "/")}`;

  return {
    name: `api-json-${routePath.replace(/\W+/g, "-")}`,
    configureServer(server) {
      server.middlewares.use(routePath, (req, res, next) => {
        if (req.method === "GET") {
          try {
            const content = fs.readFileSync(filePath, "utf8");
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(content);
          } catch {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(JSON.stringify({ ok: false, error: `Khong doc duoc ${relativeFilePath}` }));
          }
          return;
        }

        if (req.method === "POST") {
          let body = "";
          req.on("data", chunk => {
            body += chunk;
            if (body.length > maxBytes) {
              req.destroy();
            }
          });
          req.on("end", () => {
            try {
              const parsed = JSON.parse(body);
              if (!validateFn(parsed)) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json; charset=utf-8");
                res.end(JSON.stringify({ ok: false, error: "Du lieu JSON khong hop le" }));
                return;
              }
              fs.mkdirSync(path.dirname(filePath), { recursive: true });
              fs.writeFileSync(filePath, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json; charset=utf-8");
              res.end(JSON.stringify({ ok: true }));
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json; charset=utf-8");
              res.end(JSON.stringify({ ok: false, error: "JSON khong hop le" }));
            }
          });
          return;
        }

        next();
      });
    },
    handleHotUpdate({ file }) {
      if (file.replace(/\\/g, "/").endsWith(normalizedSuffix)) {
        return [];
      }
      return undefined;
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    taoMiddlewareJson(
      "/api/tai-khoan",
      "src/data/taiKhoan.json",
      data => Array.isArray(data),
      5 * 1024 * 1024
    ),
    taoMiddlewareJson(
      "/api/tuong-tac",
      "src/data/duLieuTuongTac.json",
      data => data && typeof data === "object" && !Array.isArray(data),
      20 * 1024 * 1024
    )
  ]
});
