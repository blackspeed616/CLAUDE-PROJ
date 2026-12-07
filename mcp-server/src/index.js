
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const OWNER = "blackspeed616";
const REPO = "CLAUDE-PROJ";
const BRANCH = "main";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const MAX_BATCH_SIZE = 30 * 1024 * 1024;
const MAX_FILES = 10;

function getHeaders(env) {
  return {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
    "User-Agent": "CLAUDE-PROJ-MCP"
  };
}

function validatePath(path) {
  if (
    !path.startsWith("incoming/") ||
    path.includes("..") ||
    path.includes("\\") ||
    path.endsWith("/")
  ) {
    throw new Error(`Path tidak valid: ${path}`);
  }
}

async function saveFile(env, file) {
  validatePath(file.path);

  let encoded;

  if (file.content_base64 !== undefined) {
    encoded = file.content_base64;
  } else if (file.content !== undefined) {
    encoded = btoa(
      Array.from(
        new TextEncoder().encode(file.content),
        byte => String.fromCharCode(byte)
      ).join("")
    );
  } else {
    throw new Error(`Isi file kosong: ${file.path}`);
  }

  const estimatedSize = Math.floor(encoded.length * 3 / 4);

  if (estimatedSize > MAX_FILE_SIZE) {
    throw new Error(`File melebihi batas 8 MB: ${file.path}`);
  }

  const filePath = file.path
    .split("/")
    .map(encodeURIComponent)
    .join("/");

  const url =
    `https://api.github.com/repos/${OWNER}/${REPO}/contents/${filePath}`;

  const headers = getHeaders(env);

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
      `Gagal membaca ${file.path}: ${existing.status} - ${detail}`
    );
  }

  const response = await fetch(url, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: file.message || `Upload ${file.path}`,
      content: encoded,
      branch: BRANCH,
      ...(sha ? { sha } : {})
    })
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      `Gagal menyimpan ${file.path}: ${response.status} - ${result.message}`
    );
  }

  return file.path;
}

function createServer(env) {
  const server = new McpServer({
    name: "claude-proj",
    version: "1.2.0"
  });

  const fileSchema = {
    path: z.string().min(1),
    content: z.string().optional(),
    content_base64: z.string().optional(),
    message: z.string().optional()
  };

  // SIMPAN SATU FILE
  server.registerTool(
    "save_project_file",
    {
      description:
        "Simpan satu file teks atau file biner ke GitHub CLAUDE-PROJ. File harus berada di folder incoming.",
      inputSchema: fileSchema
    },
    async file => {
      try {
        const saved = await saveFile(env, file);

        return {
          content: [{
            type: "text",
            text: `Berhasil menyimpan ${saved}.`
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

  // SIMPAN BANYAK FILE
  server.registerTool(
    "save_project_files",
    {
      description:
        "Simpan hingga 10 file sekaligus ke GitHub CLAUDE-PROJ. Mendukung teks dan base64. Maksimal 8 MB per file dan 30 MB total.",
      inputSchema: {
        files: z.array(z.object(fileSchema)).min(1).max(MAX_FILES)
      }
    },
    async ({ files }) => {
      const totalSize = files.reduce((total, file) => {
        if (file.content_base64 !== undefined) {
          return total + Math.floor(file.content_base64.length * 3 / 4);
        }

        return total +
          new TextEncoder().encode(file.content || "").length;
      }, 0);

      if (totalSize > MAX_BATCH_SIZE) {
        return {
          isError: true,
          content: [{
            type: "text",
            text: "Total ukuran batch melebihi 30 MB."
          }]
        };
      }

      const saved = [];
      const failed = [];

      for (const file of files) {
        try {
          saved.push(await saveFile(env, file));
        } catch (error) {
          failed.push(`${file.path}: ${error.message}`);
        }
      }

      return {
        isError: failed.length > 0,
        content: [{
          type: "text",
          text: [
            `Berhasil: ${saved.length}/${files.length} file.`,
            ...saved.map(path => `OK: ${path}`),
            ...failed.map(error => `GAGAL: ${error}`)
          ].join("\n")
        }]
      };
    }
  );

  
  // FINALISASI DAN PICU PEMBUATAN ZIP
  server.registerTool(
    "finalize_project",
    {
      description:
        "Panggil setelah seluruh aset proyek selesai diunggah. Memicu GitHub Actions untuk membuat ZIP baru dan mengganti lemo-film.zip lama.",
      inputSchema: {
        confirmation: z.string().min(1).describe(
          "Konfirmasi bahwa seluruh aset proyek sudah selesai diunggah."
        )
      }
    },
    async ({ confirmation }) => {
      try {
        const marker = `BUILD ${new Date().toISOString()}`;

        await saveFile(env, {
          path: "incoming/READY",
          content: marker,
          message: "Finalize project and trigger ZIP packaging"
        });

        return {
          content: [{
            type: "text",
            text:
              "Finalisasi berhasil. GitHub Actions telah dipicu untuk membuat ZIP baru dan mengganti lemo-film.zip lama."
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{
            type: "text",
            text: `Finalisasi gagal: ${error.message}`
          }]
        };
      }
    }
  );

  return server;
}

export default {
  async fetch(request, env, ctx) {
    if (
      request.headers.get("Authorization") !==
      `Bearer ${env.MCP_API_KEY}`
    ) {
      return new Response("Unauthorized", { status: 401 });
    }

    return createMcpHandler(() => createServer(env))(
      request,
      env,
      ctx
    );
  }
};
