#!/usr/bin/env python3
"""Transliteration-vs-transcription consistency audit for the dictionary.

schemas/vocabulary.schema.json lists the languages that are meant to carry
`transliteration` (Latin) rather than IPA `transcription`:

    ru, el, ka, hy, ba, cv, tt

This audit reports, per language, how many entries use each field and flags
languages that diverge from the schema's intent. It does NOT modify data.
Run with --check to exit non-zero when a language is inconsistent (CI mode).
"""
import glob, json, os, sys
from collections import defaultdict

TRANSLITERATION_LANGS = {"ru", "el", "ka", "hy", "ba", "cv", "tt"}


def main(check):
    per = defaultdict(lambda: {"transcription": 0, "transliteration": 0, "neither": 0})
    for f in glob.glob("vocabulary/*/**/*.json", recursive=True):
        if "index" in os.path.basename(f):
            continue
        lang = f.split("/")[1]
        data = json.load(open(f, encoding="utf-8"))
        entries = data if isinstance(data, list) else list(data.values())
        for e in entries:
            if not isinstance(e, dict):
                continue
            if "transcription" in e:
                per[lang]["transcription"] += 1
            elif "transliteration" in e:
                per[lang]["transliteration"] += 1
            else:
                per[lang]["neither"] += 1

    problems = []
    for lang in sorted(per):
        c = per[lang]
        print(f"{lang:4} transcription={c['transcription']:5} transliteration={c['transliteration']:5} neither={c['neither']:4}")
        if lang in TRANSLITERATION_LANGS and c["transcription"] > 0:
            problems.append((lang, f"{c['transcription']} entries use transcription; schema lists it for transliteration"))
        if lang not in TRANSLITERATION_LANGS and c["transliteration"] > 0:
            problems.append((lang, f"{c['transliteration']} entries use transliteration; schema expects transcription"))
    print()
    for lang, msg in problems:
        print(f"WARN {lang}: {msg}")
    print(f"\n{len(problems)} language(s) diverge from the schema's transliteration list")
    return 1 if (check and problems) else 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv))
