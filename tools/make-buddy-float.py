"""Draws Buddy with a floating tassel, from the same wave as the kite tail on kitelightstudios.com.

Writes logos/buddy-float.svg (moving) and logos/buddy-still.svg (for people who ask for less motion).
With a folder as argument, also writes opening-screen.svg there: the whole opening screen, for the website.
Run from the project folder: python3 tools/make-buddy-float.py [folder]   (the folder option needs fonttools and brotli)
"""
import math, os, sys

SECS, FRAMES = 3.6, 24   # one full wave; the loop has no visible join
X, Y = 392, 150          # the corner of the cap, where the tassel is tied
GOLD = '#ffc93c'

def cord(phase, n=10):
    """Like the kite tail: still at the knot, rippling more towards the end, carried by a light wind."""
    pts = []
    for i in range(n + 1):
        u = i / n
        pts.append((X + math.sin(u * 4 - phase) * 15 * u + u * u * 34, Y + u * 92))
    return pts

def strand(phase, k):
    x, y = cord(phase)[-1]
    out = []
    for i in range(6):
        u = i / 5
        sway = (math.sin(4 + u * 2 - phase) - math.sin(4 - phase)) * 11
        out.append((x + k * 13 * u + sway + 12 * u, y + 46 * u))
    return out

def d(pts):
    return 'M' + 'L'.join('%.1f %.1f' % p for p in pts)

def path(fn, width, move):
    anim = ''
    if move:
        vals = ';'.join(d(fn(2 * math.pi * f / FRAMES)) for f in range(FRAMES + 1))
        anim = f'<animate attributeName="d" dur="{SECS}s" repeatCount="indefinite" values="{vals}"/>'
    return f'<path d="{d(fn(0))}" stroke-width="{width}">{anim}</path>'

def knot(move):
    ends = [cord(2 * math.pi * f / FRAMES)[-1] for f in range(FRAMES + 1)]
    anim = ''.join(f'<animate attributeName="{a}" dur="{SECS}s" repeatCount="indefinite" values="{";".join("%.1f" % e[i] for e in ends)}"/>'
                   for i, a in enumerate(('cx', 'cy'))) if move else ''
    return f'<circle cx="{ends[0][0]:.1f}" cy="{ends[0][1]:.1f}" r="12" fill="{GOLD}" stroke="none">{anim}</circle>'

def buddy(move):
    bob = f'<animateTransform attributeName="transform" type="translate" dur="{SECS}s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" values="0 4;0 -6;0 4"/>' if move else ''
    def eye(x):
        blink = ''.join(f'<animate attributeName="{a}" dur="{SECS}s" repeatCount="indefinite" keyTimes="0;.40;.43;.46;1" values="{v}"/>'
                        for a, v in (('y', '256;256;269;256;256'), ('height', '30;30;4;30;30'))) if move else ''
        return f'<rect x="{x}" y="256" width="36" height="30" rx="12">{blink}</rect>'
    return f'''<g>{bob}<g stroke="#22263a" stroke-width="14" stroke-linejoin="round" stroke-linecap="round">
<rect x="130" y="170" width="252" height="232" rx="76" fill="#2de1c2"/><rect x="168" y="232" width="176" height="78" rx="39" fill="#22263a"/>
<path d="M214 352 Q256 380 298 352" fill="none"/>
<path d="M120 150 L256 96 L392 150 L256 204Z" fill="#22263a"/><path d="M188 178 V218 Q256 246 324 218 V178" fill="#22263a"/></g>
<g fill="#c6ff3d">{eye(196)}{eye(280)}</g><rect x="150" y="190" width="22" height="70" rx="11" fill="#fff" opacity=".3"/>
<g fill="none" stroke="{GOLD}" stroke-linecap="round" stroke-linejoin="round">{path(cord, 10, move)}{''.join(path(lambda p, k=k: strand(p, k), 7, move) for k in (-1, 0, 1))}{knot(move)}</g></g>'''

GRAD = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b59cff"/><stop offset="1" stop-color="#6741d9"/></linearGradient></defs>'

def icon(move):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{GRAD}<rect width="512" height="512" fill="url(#g)"/>{buddy(move)}</svg>\n'

def text(s, weight, size, cx, y, fill, track=0):
    """The words as outlines, one drawing per word, centred on cx."""
    from fontTools.ttLib import TTFont
    from fontTools.varLib.instancer import instantiateVariableFont
    from fontTools.pens.svgPathPen import SVGPathPen
    f = instantiateVariableFont(TTFont('fonts/manrope.woff2'), {'wght': weight})
    gs, cmap, k, x, words = f.getGlyphSet(), f.getBestCmap(), size / f['head'].unitsPerEm, 0, ['']
    for ch in s:
        g, pen = cmap[ord(ch)], SVGPathPen(gs, lambda v: '%d' % round(v))
        gs[g].draw(pen)
        if ch == ' ': words.append('')
        else: words[-1] += f'<path transform="translate({x:.0f} 0)" d="{pen.getCommands()}"/>'
        x += gs[g].width + track * f['head'].unitsPerEm
    return [f'<g fill="{fill}" transform="translate({cx - x * k / 2:.1f} {y}) scale({k:.5f} {-k:.5f})">{w}</g>' for w in words]

def screen():
    """640 x 1385, the size of the other app pictures on the website. Same layout as #splash at 390 points wide."""
    z = 640 / 390
    ease = 'dur="1.2s" fill="freeze" calcMode="spline" keySplines=".35 0 .25 1"'
    def rise(begin, inner):
        return (f'<g opacity="0"><animate attributeName="opacity" begin="{begin}s" {ease} values="0;1"/>'
                f'<animateTransform attributeName="transform" type="translate" begin="{begin}s" {ease} values="0 {5*z:.0f};0 0"/>{inner}</g>')
    s = 132 * z
    art = f'<svg x="{320-s/2:.1f}" y="505" width="{s:.1f}" height="{s:.1f}" viewBox="0 0 512 512"><g clip-path="url(#c)"><rect width="512" height="512" fill="url(#g)"/>{buddy(True)}</g></svg>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 1385" width="640" height="1385"><title>Future Founders: Prepare for life</title>{GRAD}'
            f'<clipPath id="c"><rect width="512" height="512" rx="116"/></clipPath><rect width="640" height="1385" fill="#fbf7f0"/>{rise(0, art)}'
            + rise(.45, ''.join(text('Future Founders', 800, 34 * z, 320, 805, '#22263a', -.02)))
            + ''.join(rise(1.15 + .25 * i, w) for i, w in enumerate(text('Prepare for life', 800, 27 * z, 320, 872, '#6741d9', -.01)))
            + '</svg>\n')

for name, move in (('float', True), ('still', False)):
    open(f'logos/buddy-{name}.svg', 'w').write(icon(move))
if len(sys.argv) > 1:
    open(os.path.join(sys.argv[1], 'opening-screen.svg'), 'w').write(screen())
