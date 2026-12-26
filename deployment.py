"""Runtime configuration shared by local Uvicorn and the Northflank container."""

import os
from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.engine import make_url

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
HOSTED = (
    os.getenv("KARYA_ENV") == "production"
)


def port():
    try:
        value = int(os.getenv("PORT", "8000"))
        if not 1 <= value <= 65535:
            raise ValueError
        return value
    except ValueError:
        raise RuntimeError("PORT must be an integer between 1 and 65535") from None


def database_url(raw, hosted):
    raw = (raw or "").strip()
    if not raw:
        if hosted:
            raise RuntimeError("DATABASE_URL must reference persistent PostgreSQL")
        raw = "sqlite:///" + (ROOT / "flow.db").as_posix()
    try:
        url = make_url(raw)
        if url.drivername in ("postgres", "postgresql", "postgresql+psycopg"):
            if hosted and not (
                url.host and url.database and url.username and url.password
            ):
                raise ValueError
            return url.set(drivername="postgresql+psycopg")
        if not hosted and url.drivername == "sqlite":
            return url
    except Exception:
        pass
    raise RuntimeError("Invalid DATABASE_URL. Use a PostgreSQL connection string.")


def database():
    if HOSTED:
        if not (DIST / "index.html").is_file():
            raise RuntimeError("Missing frontend. Run npm run build.")
        if os.getenv("SECURE_COOKIE", "1") != "1":
            raise RuntimeError("Production requires secure cookies")
        if not os.getenv("SARVAM_API_KEY", "").strip():
            raise RuntimeError("Set SARVAM_API_KEY in the backend environment")
    url = database_url(os.getenv("DATABASE_URL"), HOSTED)
    options = {"hide_parameters": True, "pool_pre_ping": True}
    if url.get_backend_name() == "postgresql":
        options.update(
            pool_size=2,
            max_overflow=2,
            pool_timeout=10,
            pool_recycle=900,
            connect_args={"connect_timeout": 8},
        )
    return create_engine(url, **options)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "engine:app",
        host="0.0.0.0" if HOSTED else "127.0.0.1",
        port=port(),
        workers=1,
        server_header=False,
    )
