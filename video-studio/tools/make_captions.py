"""Turn words.json into corrected caption phrases (public/captions.json).
Edit FIXES for misheard words: {first_index: (last_index, "replacement text")}."""
import json, sys
words = json.load(open('public/words.json'))
FIXES = {
    4: (5, 'co-founder'), 60: (64, 'IoT / Embedded Systems Engineer'), 72: (73, 'work experience,'),
    76: (76, 'Mumbai.'), 82: (83, 'ESP32,'), 87: (88, 'has taken'), 98: (98, 'working'),
    112: (113, 'co-founders,'), 115: (116, 'co-founders.'), 134: (137, 'the opportunity,'),
    12: (12, 'hiring.'), 13: (13, 'We'), 32: (32, 'design'), 35: (35, 'make'), 96: (96, 'schematic'), 42: (42, 'So'),
    138: (144, 'please apply, link in the comments.'),
}
tokens, i = [], 0
while i < len(words):
    if i in FIXES:
        j, text = FIXES[i]
        tokens.append({'text': text, 'start': words[i]['start'], 'end': words[j]['end'], 'lock': True}); i = j + 1
    else:
        w = words[i]; tokens.append({'text': w['word'], 'start': w['start'], 'end': w['end'], 'lock': False}); i += 1
phrases, cur = [], []
def flush():
    if cur: phrases.append({'text': ' '.join(t['text'] for t in cur), 'start': cur[0]['start'], 'end': cur[-1]['end']}); cur.clear()
for t in tokens:
    if t['lock'] and len(t['text'].split()) > 2: flush(); cur.append(t); flush(); continue
    cur.append(t)
    if len(cur) >= 3 or t['text'][-1] in '.,?!' or sum(len(x['text']) for x in cur) > 16: flush()
flush()
for a, b in zip(phrases, phrases[1:]): a['end'] = min(max(a['end'], b['start'] - 0.05), b['start'])
json.dump(phrases, open('public/captions.json', 'w'), indent=1)
print(len(phrases), 'phrases'); [print(f"{p['start']:5.1f} {p['text']}") for p in phrases]
