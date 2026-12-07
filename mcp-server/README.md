
# CLAUDE-PROJ MCP Backend

Backend MCP untuk menghubungkan Claude.ai dengan repository CLAUDE-PROJ.

## Fungsi

- Menerima file hasil produksi video dari Claude.ai.
- Mengemas file menjadi ZIP.
- Memperbarui file lemo-film.zip di root repository.
- Mempertahankan nama dan lokasi ZIP yang sama.

## Keamanan

GitHub token dan MCP API key disimpan sebagai Cloudflare Worker Secrets.

Jangan menyimpan token atau kredensial di repository.

Trigger Cloudflare build
