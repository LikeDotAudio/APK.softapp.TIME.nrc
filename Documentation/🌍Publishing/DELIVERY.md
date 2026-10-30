# TIME.nrc delivery

One static HTML file. No build, no dependencies, no tests.

- **Repository:** https://github.com/LikeDotAudio/APK.softapp.TIME.nrc, a submodule of APK.audio at
  `PODS/POD.THIN/Softapps/TIME/TIME.nrc`.
- **Image:** `PODS/POD.THIN/WEB.Frontend-Assets/Docker/Dockerfile` copies `PODS/POD.THIN/Softapps`
  to `/srv/www/Softapps` (linked as `/srv/www/APK:Softapps`); the Storage-Portal (:8080) proxies
  `/APK:Softapps/` there. The page lands at `/APK:Softapps/TIME/TIME.nrc/index.html`.
- **Runtime need:** `GET /api/time` on the same origin, answered by the OS API
  (`PODS/POD.THIN/WEB.OsApi/SRC/server.py`). Anywhere else the page runs in its unverified mode.
- **After an edit:** `up-stack.sh WEB.Frontend-Assets`
  (`PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh`), commit here, bump the pointer in APK.audio.
- **Not automated:** tests (none), CI (none), any public site.
- **Smoke:** [SMOKE.md](../🧩Manual%20and%20Artifacts/SMOKE.md), written by `.apk.scripts/smoke.py`.
