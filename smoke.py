import os, tempfile, threading, subprocess, time

with tempfile.TemporaryDirectory() as folder:
    os.environ.update(
        DATABASE_URL="sqlite:///" + folder + "/browser.db", SARVAM_API_KEY="", KARYA_ADMIN_USERS=""
    )
    import uvicorn, engine

    # Reserve a generated identity only after creating it in this temporary DB.
    import secrets
    from fastapi import Response
    admin = "qa-"+secrets.token_hex(5)
    password = secrets.token_urlsafe(24)
    engine.auth(engine.Login(name=admin,password=password,register=True),Response())
    os.environ.update(KARYA_ADMIN_USERS=admin, QA_ADMIN_PASSWORD=password)
    engine.limits.clear()
    server = uvicorn.Server(uvicorn.Config(engine.app, port=8011, log_level="warning"))
    thread = threading.Thread(target=server.run, daemon=True)
    thread.start()
    for _ in range(100):
        if server.started:
            break
        time.sleep(0.1)
    try:
        subprocess.run(["node", "browser.mjs"], check=True, timeout=300)
    finally:
        server.should_exit = True
        thread.join(5)
        engine.db.dispose()

