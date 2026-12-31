"""Lager utgaven som ligger på claude.ai: python3 claude-utgave.py <utfil>
Samme spill, men skrifter og Three.js hentes fra nettet, siden den ligger som én fil der."""
import pathlib, sys
s = (pathlib.Path(__file__).parent.parent / "index.html").read_text()
a = s.index('<link rel="manifest"'); b = s.index("</style>", a) + 8
s = s[:a] + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Grandstander:wght@700;900&display=swap">' + s[b:]
for gml, ny in [('<script src="bibliotek/three.min.js"></script>', '<script src="https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js"></script>'),
                ("document.write('<script src=\"https://cdn.jsdelivr.net/npm/three", "document.write('<script src=\"https://unpkg.com/three")]:
    assert s.count(gml) == 1, gml
    s = s.replace(gml, ny)
pathlib.Path(sys.argv[1]).write_text(s)
