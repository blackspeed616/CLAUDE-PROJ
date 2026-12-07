
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const OWNER = "blackspeed616";
const REPO = "CLAUDE-PROJ";
const BRANCH = "main";

function createServer(env) {
  const server = new McpServer({
    name: "claude-proj",
    version: "1.0.0"
  });

  server.registerTool(
    "save_project_file",
    {
      description: "Simpan file proyek ke folder incoming di GitHub CLAUDE-PROJ.",
      inputSchema: {
        path: z.string().min(1),
        content: z.string().optional(),
        content_base64: z.string().optional(),
        message: z.string().optional()
      }
    },
    async ({ path, content, content_base64, message }) => {
      try {
        if (
          !path.startsWith("incoming/") ||
          path.includes("..") ||
          path.includes("\\")
        ) {
          throw new Error("Path hanya boleh berada di folder incoming.");
        }

        if ((content === undefined) === (content_base64 === undefined)) {
          throw new Error("Isi file harus berupa content atau content_base64.");
        }

        const encoded =
          content_base64 ??
          btoa(
            Array.from(
              new TextEncoder().encode(content),
              byte => String.fromCharCode(byte)
            ).join("")
          );

        if (encoded.length > 11_000_000) {
          throw new Error("File terlalu besar. Maksimal sekitar 8 MB.");
        }

        const filePath = path
          .split("/")
          .map(encodeURIComponent)
          .join("/");

        const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${filePath}`;

        const headers = {
          Authorization: `Bearer ${env.GITHUB_TOKEN}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "Content-Type": "application/json",
          "User-Agent": "CLAUDE-PROJ-MCP"
        };

        let sha;

        const existing = await fetch(
          `${url}?ref=${BRANCH}`,
          { headers }
        );

        if (existing.ok) {
  sha = (await existing.json()).sha;
} else if (existing.status !== 404) {
  const detail = await existing.text();
  throw new Error(
    `GitHub gagal membaca file: ${existing.status} - ${detail}`
  );
}
        
        const response = await fetch(url, {
          method: "PUT",
          headers,
          body: JSON.stringify({
            message: message || `Upload ${path}`,
            content: encoded,
            branch: BRANCH,
            ...(sha ? { sha } : {})
          })
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || `GitHub error ${response.status}`
          );
        }

        return {
          content: [{
            type: "text",
            text: `Berhasil menyimpan ${path} ke GitHub.`
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{
            type: "text",
            text: error.message
          }]
        };
      }
    }
  );

  return server;
}

export default {
  async fetch(request, env, ctx) {
    if (request.headers.get("Authorization") !== `Bearer ${env.MCP_API_KEY}`) {
      return new Response("Unauthorized", { status: 401 });
    }

    return createMcpHandler(() => createServer(env))(
      request,
      env,
      ctx
    );
  }
};
