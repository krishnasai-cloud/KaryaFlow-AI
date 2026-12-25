import os, tempfile, threading, subprocess, time

with tempfile.TemporaryDirectory() as folder:
    os.environ.update(
        DATABASE_URL="sqlite:///" + folder + "/browser.db", SARVAM_API_KEY=""
    )
    import uvicorn, engine

    server = uvicorn.Server(uvicorn.Config(engine.app, port=8011, log_level="warning"))
    thread = threading.Thread(target=server.run, daemon=True)
    thread.start()
    for _ in range(100):
        if server.started:
            break
        time.sleep(0.1)
    try:
        subprocess.run(["node", "browser.mjs"], check=True, timeout=180)
    finally:
        server.should_exit = True
        thread.join(5)
        engine.db.dispose()

