import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

function apiTaiKhoanJson() {
  const filePath = path.resolve(process.cwd(), "src/data/taiKhoan.json");

  return {
    name: "api-tai-khoan-json",
    configureServer(server) {
      server.middlewares.use("/api/tai-khoan", (req, res, next) => {
        if (req.method === "GET") {
          try {
            const content = fs.readFileSync(filePath, "utf8");
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(content);
          } catch {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(JSON.stringify({ ok: false, error: "Khong doc duoc taiKhoan.json" }));
          }
          return;
        }

        if (req.method === "POST") {
          let body = "";
          req.on("data", chunk => {
            body += chunk;
            if (body.length > 5 * 1024 * 1024) {
              req.destroy();
            }
          });
          req.on("end", () => {
            try {
              const parsed = JSON.parse(body);
              if (!Array.isArray(parsed)) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json; charset=utf-8");
                res.end(JSON.stringify({ ok: false, error: "Du lieu phai la mang JSON" }));
                return;
              }
              fs.mkdirSync(path.dirname(filePath), { recursive: true });
              fs.writeFileSync(filePath, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json; charset=utf-8");
              res.end(JSON.stringify({ ok: true, count: parsed.length }));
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
      if (file.replace(/\\/g, "/").endsWith("/src/data/taiKhoan.json")) {
        return [];
      }
      return undefined;
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), apiTaiKhoanJson()]
});
