import os, httpx
from dotenv import load_dotenv

load_dotenv()


def probe(path, **kw):
    try:
        r = httpx.post(
            "https://api.sarvam.ai/" + path,
            headers={"api-subscription-key": os.environ["SARVAM_API_KEY"]},
            timeout=35,
            **kw,
        )
        print(path, r.status_code, flush=True)
        if r.status_code in (401, 402, 403, 429):
            raise SystemExit(1)
    except Exception as e:
        print(type(e).__name__)


probe(
    "v2/chat/completions",
    json=dict(
        model="sarvam-105b",
        messages=[dict(role="user", content="Say hello")],
        max_tokens=40,
    ),
)
probe("v2/embeddings", json=dict(model="embeddinggemma-2", input=["study"]))
probe(
    "translate",
    json=dict(
        input="Study",
        source_language_code="en-IN",
        target_language_code="te-IN",
        model="sarvam-translate:v1",
    ),
)
probe(
    "text-to-speech",
    json=dict(
        text="చదువు",
        language_code="te-IN",
        speaker="simran_en_customer",
        model="bulbul:v4-flash",
    ),
)

