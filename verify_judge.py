import sys,os,threading,subprocess,time
sys.path.insert(0,os.getcwd())
os.environ["SARVAM_API_KEY"]=""
import tempfile
workspace=tempfile.TemporaryDirectory()
os.environ.update(DATABASE_URL="sqlite:///"+workspace.name+"/guest.db",KARYA_ADMIN_USERS="")
import engine,uvicorn
server=uvicorn.Server(uvicorn.Config(engine.app,host="127.0.0.1",port=8134,log_level="error",lifespan="off"))
thread=threading.Thread(target=server.run,daemon=True)
thread.start()
for _ in range(150):
    if server.started:break
    time.sleep(.1)
if not server.started: raise SystemExit("Local server did not start")
try:
    subprocess.run(["node","verify_judge.mjs"],check=True,timeout=280)
finally:
    server.should_exit=True
    thread.join(10)
    engine.db.dispose()
    workspace.cleanup()
