"""Provision a new local-only demo identity. Never overwrite an existing account."""
import sys
from pathlib import Path
from engine import HOSTED, Login, db, users, is_admin, ph, judge_workspace, secrets, ROOT


def provision(name):
    if HOSTED or db.url.get_backend_name()!="sqlite" or Path(db.url.database).resolve()!=ROOT/"flow.db":
        raise SystemExit("Use the local development database only.")
    name=name.casefold()
    if is_admin(name):
        raise SystemExit("Reserved account")
    credentials=Login(name=name,password=secrets.token_urlsafe(25))
    location=ROOT/"runtime"/"judge-login.txt"
    workspace=judge_workspace()
    with db.begin() as conn:
        if conn.scalar(users.select().where(users.c.name==name)):
            raise SystemExit("Existing account left unchanged")
        conn.execute(users.insert().values(name=name,password=ph.hash(credentials.password),
                                          state=workspace,version=0))
        with location.open("x",encoding="utf8") as output:
            output.write(name+"\n"+credentials.password+"\n")
    print("Created non-admin sample workspace. Private login in runtime/judge-login.txt")


if __name__=="__main__":
    provision(sys.argv[1])
