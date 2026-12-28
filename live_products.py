import os, sys, json, secrets, base64, io, wave
from pathlib import Path

os.environ["DATABASE_URL"] = "sqlite:///sarvam-tests.db"
from fastapi.testclient import TestClient
from engine import app

c = TestClient(app, headers={"x-flow": "1"})


def state():
    return c.get("/api/state").json()


def run(op, **args):
    files = args.pop("files", None)
    r = c.post(
        "/api/run", data=dict(payload=json.dumps(dict(op=op, **args))), files=files
    )
    if r.status_code != 200:
        print(op, r.status_code)
    r.raise_for_status()
    return r.json()


def test():
    mode = sys.argv[1]
    if mode == "audio":
        for lang, text in {
            "te": "నాకు రేపు పరీక్ష ఉంది. ఇంకా చదవడం మొదలు పెట్టలేదు. నాకు ఒక స్టడీ ప్లాన్ తయారు చేయి.",
            "hi": "कल मेरी परीक्षा है। मेरे लिए पढ़ाई की योजना बनाइए।",
            "en": "I have an exam tomorrow. Please create a study plan.",
        }.items():
            run("language", lang=lang)
            d = run("speak", text=text, lang=lang)
            raw = base64.b64decode(d["audio"])
            print(lang, len(raw), raw[:4], flush=True)
            if raw:
                Path("qa-" + lang + ".wav").write_bytes(raw)
            if d["provider"] != "configured":
                break
    if mode == "translate":
        for lang in "te hi ta kn ml bn mr gu pa od".split():
            d = run("translate", lang=lang, text="Review your notes.")
            text = d["last"]["reply"]
            print(
                lang,
                d["hub"].get("Translate", {}).get("status"),
                text.encode("unicode_escape")[:60],
                flush=True,
            )
            if d["provider"] != "configured":
                break
    if mode in ("listen", "dictate"):
        for lang in ["te", "hi", "en"]:
            raw = Path("qa-" + lang + ".wav").read_bytes()
            with wave.open(io.BytesIO(raw)) as w:
                print(lang, w.getframerate(), w.getnframes())
            r = c.post("/api/" + mode, files={"file": ("voice.wav", raw, "audio/wav")})
            r.raise_for_status()
            result = r.json()
            print(
                lang,
                result.get("lang"),
                len(result["text"]),
                len(result.get("notes", "")),
                result.get("degraded"),
                flush=True,
            )
            if result["text"]:
                Path("qa-" + mode + "-" + lang + ".log").write_text(
                    result["text"], encoding="utf8"
                )
            if not result["text"]:
                break
    if mode == "vision":
        from PIL import Image, ImageDraw, ImageFont

        from datetime import date, timedelta
        due = (date.today()+timedelta(days=1)).isoformat()
        img = Image.new("RGB", (850, 380), "white")
        draw = ImageDraw.Draw(img)
        draw.multiline_text(
            (40, 40),
            "Mathematics syllabus\nUnit 1: Algebra\nUnit 2: Geometry\nSubmit practice questions by " + due + ".",
            fill="black",
            font=ImageFont.truetype("arial.ttf", 30),
            spacing=28,
        )
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        Path("qa-syllabus.png").write_bytes(buf.getvalue())
        d = run("upload", files={"file": ("syllabus.png", buf.getvalue(), "image/png")})
        doc = d["docs"][-1]
        print(doc["source"], doc["text"][:240].encode("unicode_escape"))
        assert doc["source"] == "Sarvam Vision" and "algebra" in doc["text"].lower()
        Path("qa-vision.log").write_text(doc["text"], encoding="utf8")
    if mode == "studio":
        import time

        response = c.post(
            "/api/studio",
            data={"source": "en", "target": "hi"},
            files={"file": ("study.wav", Path("qa-en.wav").read_bytes(), "audio/wav")},
        )
        for i in range(18):
            response.raise_for_status()
            out = response.json()
            if out.get("audio"):
                audio = base64.b64decode(out["audio"])
                print("export bytes", len(audio), audio[:4])
                break
            if not out["hub"]["Content Studio"].get("job"):
                break
            time.sleep(5)
            response = c.post("/api/studio")
        assert response.json().get("audio")
    if mode == "matrix":
        prompts = {
            "hi": "",
            "ta": "நாளை தேர்வு. படிக்க ஒரு திட்டம் உருவாக்கு.",
            "kn": "ನಾಳೆ ಪರೀಕ್ಷೆ ಇದೆ. ಓದಲು ಯೋಜನೆ ಮಾಡಿ.",
            "ml": "നാളെ പരീക്ഷയാണ്. പഠിക്കാൻ ഒരു പദ്ധതി തയ്യാറാക്കൂ.",
            "bn": "কাল পরীক্ষা। পড়ার পরিকল্পনা বানাও।",
            "mr": "उद्या परीक्षा आहे. अभ्यासाचे नियोजन करा.",
            "gu": "કાલે પરીક્ષા છે. અભ્યાસ માટે યોજના બનાવો.",
            "pa": "ਕੱਲ੍ਹ ਪ੍ਰੀਖਿਆ ਹੈ। ਪੜ੍ਹਾਈ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।",
            "od": "କାଲି ପରୀକ୍ଷା ଅଛି। ପଢ଼ିବା ପାଇଁ ଯୋଜନା କର।",
        }
        for lang, prompt in prompts.items():
            try:
                if lang == "hi":
                    transcript = Path("qa-listen-hi.log").read_text(encoding="utf8")
                else:
                    run("language", lang=lang)
                    speech = run("speak", lang=lang, text=prompt)
                    raw = base64.b64decode(speech["audio"])
                    if not raw.startswith(b"RIFF"):
                        print(lang, "no WAV")
                        continue
                    data = c.post(
                        "/api/listen", files={"file": ("voice.wav", raw, "audio/wav")}
                    ).json()
                    print(
                        lang,
                        len(raw),
                        data.get("lang"),
                        len(data.get("text", "")),
                        flush=True,
                    )
                    transcript = data["text"]
                if not transcript:
                    continue
                d = run("agent", lang=lang, text=transcript)
                print(
                    lang,
                    d["last"]["method"],
                    len(d["last"]["ids"]),
                    bool(d["last"]["decision"]),
                    bool(d["last"]["improvement"]),
                    d["last"]["reply"][:9].encode("unicode_escape"),
                    flush=True,
                )
            except Exception as exc:
                print(lang, type(exc).__name__, flush=True)
            if state()["provider"] != "configured":
                break
    if mode == "recheck":
        for lang, text in {
            "hi": "कल मेरी परीक्षा है। पढ़ाई की एक योजना बनाइए।",
            "ta": "நாளை தேர்வு. படிக்க ஒரு திட்டம் உருவாக்கு.",
            "mr": "उद्या परीक्षा आहे. अभ्यासाचे नियोजन करा.",
            "ml": "നാളെ പരീക്ഷയാണ്. പഠിക്കാൻ ഒരു പദ്ധതി തയ്യാറാക്കൂ.",
            "bn": "কাল পরীক্ষা। পড়ার পরিকল্পনা বানাও।",
        }.items():
            d = run("agent", text=text, lang=lang)
            print(
                lang,
                d["last"]["method"],
                len(d["last"]["ids"]),
                d["last"]["reply"][:10].encode("unicode_escape"),
                flush=True,
            )
    if mode == "memory":
        run("add", text="Prepare for exam with practice questions")
        d = run(
            "agent",
            text="I have an exam tomorrow and haven't started studying. Create a study plan.",
        )
        print(
            d["last"]["method"],
            d["last"]["matches"],
            len(d["last"]["ids"]),
            len(d["last"]["improvement"]),
        )
        assert d["last"]["matches"] and d["last"]["improvement"]


if __name__ == "__main__":
    c.post(
        "/api/auth",
        json=dict(
            name="qa-" + secrets.token_hex(5),
            password=secrets.token_hex(20),
            register=True,
        ),
    ).raise_for_status()
    os.environ["KARYA_ADMIN_USERS"]=state()["name"]  # isolated QA database only
    try:
        test()
    finally:
        print(
            json.dumps(
                {
                    k: {a: b for a, b in v.items() if a != "job"}
                    for k, v in state()["hub"].items()
                }
            ),
            flush=True,
        )
        c.post("/api/logout")
