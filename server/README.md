# Phase 3 — local security service

This is a metadata-only preflight API for Ubuntu/Docker. It does not accept, save, or serve artwork. The current GitHub Pages site and Firestore are unchanged.

## 1. Create a restricted server credential

Open https://console.cloud.google.com/iam-admin/serviceaccounts?project=art-university-29055. Create a dedicated service account (e.g. art-university-server), grant the project role Firebase Authentication Viewer (roles/firebaseauth.viewer), and create a JSON key from its Keys tab. This role permits reading user status for revoked/disabled-token checks; it does not grant Firestore or file write access. Do not use the broadly privileged default Firebase Admin account. If key creation is blocked by organization policy, do not weaken that policy: use an approved credential method instead. Never upload the key to GitHub or paste it into chat.

Securely transfer the downloaded key to Ubuntu, then run (adjust the source path):
```sh
sudo install -d -m 0750 /etc/art-university
sudo install -o 1000 -g 1000 -m 0400 /path/to/downloaded-key.json /etc/art-university/firebase-admin.json
```
The Node container runs as UID 1000; for rootless Docker/user namespace remapping, adjust the mapped ownership instead. Keep only protected copies of the key and revoke any exposed keys. The service requires outbound HTTPS to Google APIs.

## 2. Clone and start
```sh
git clone https://github.com/leglerisaac/Art-University.git
cd Art-University/server
cp .env.example .env
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:8088/health
```
If already cloned, run git pull instead. Health output: {"status":"ok","phase":3,"uploadsEnabled":false}. Health is a process check, not proof Firebase credentials work. No disk storage is mounted except the read-only credential. The host port is loopback only. Use a current Docker release and do not forward this port on your router.

## 3. Verify real Google authentication

In Firebase Console → Authentication → Settings → Authorized domains, add localhost temporarily. Open http://localhost:8088/local-test in a browser on the Ubuntu server. For a remote desktop on your LAN, use SSH forwarding if SSH is already configured:
```sh
ssh -N -L 8088:127.0.0.1:8088 YOUR_UBUNTU_USER@YOUR_SERVER_LAN_IP
```
Keep that terminal open, then open http://localhost:8088/local-test on your computer. Sign in with your Art-University Google account and select Run security checks. All seven checks should PASS. No token is printed or saved by the test page. If Google sign-in fails, check the authorized domain and popup settings. If the real-token check fails, check the credential project and role; never share the key or token. Inspect logs with docker compose logs --tail=50 security.

After testing set ENABLE_LOCAL_TEST to "0" in compose.yaml and run docker compose up -d. Remove localhost from authorized domains unless needed for development. Do not expose this local test page over a public tunnel.

## Security policy (initial defaults)

- Valid Firebase ID token from the fixed Art-University project; revoked/disabled accounts rejected. Identity comes from token, never from user-supplied UID.
- Exact browser origin allowlist; CORS is not authorization. Local test origin only while enabled.
- Metadata JSON only: 16 KiB body, no compressed payloads, strict keys, known course and assignment IDs.
- JPEG, PNG, WebP and PDF only; matching filename extension; traversal and unsafe names rejected.
- 25 MiB per declared file, 5 files, 75 MiB combined. These are metadata checks, NOT proof of real file contents or size.
- Proposed 5 GiB per-account quota; NOT enforced yet because storage is disabled.
- In-memory fixed-window limits: 120 requests/min per peer IP, 30 per verified UID; bounded keys, request timeouts, max connections. Behind a tunnel the peer IP is shared; redesign edge throttling before public exposure.
- Non-root read-only container with dropped capabilities, CPU/memory/PID limits, rotated Docker logs. No credentials or tokens logged.

## Phase 4 gating requirements

Before exposing a public HTTPS endpoint or accepting bytes: disable local test UI, configure named HTTPS tunnel or reverse proxy, configure trusted proxy/edge throttling, stream actual bytes with enforced limits, verify file signatures and parse/re-encode images safely (pixel/decompression limits), quarantine/scan PDFs and files, enforce quotas transactionally, verify enrollment/ownership, generate opaque server-side file IDs, store privately outside the web root, use authenticated download endpoints and safe content disposition, implement audit logs without tokens, cleanup orphan files, backups/restore tests, and test failure cases. Never treat successful metadata preflight as permission to bypass actual upload checks. No files or portfolio features implemented in this phase.

Run unit and HTTP tests without Firebase credentials: cd server && node --test security.test.mjs (Node 22+). The Docker build also runs them. Tests inject a fake token verifier; the local browser smoke test verifies the actual Firebase connection.
