"""Builds the favicon set (public/) and the 1200x630 social sharing cards (src/assets/og/).
Run: python3 scripts/make-brand-images.py <dir with fraunces.ttf, fraunces-i.ttf, figtree.ttf>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
FD = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
PETAL, BLUSH, ROSE, PLUM, BRICK, TEXT = '#FAF3EE', '#F2DFD8', '#C48D88', '#3B2124', '#8E3F33', '#5E4548'

def font(name, size, wght=None, extra=None):
    f = ImageFont.truetype(os.path.join(FD, name), size)
    if wght is not None:
        axes = {'wght': wght}
        if extra: axes.update(extra)
        names = [a['name'] if isinstance(a['name'], str) else a['name'].decode() for a in f.get_variation_axes()]
        tags = {'Weight': 'wght', 'Optical size': 'opsz', 'Softness': 'SOFT', 'Wonky': 'WONK', 'Optical Size': 'opsz'}
        vals = []
        for a, n in zip(f.get_variation_axes(), names):
            t = tags.get(n, n)
            vals.append(axes.get(t, a['default']))
        f.set_variation_by_axes(vals)
    return f

# ---------- favicon: the hand-lettered F from the logo on dusty rose, brick dot ----------
logo = Image.open(P('src/assets/brand/logo-cream.png')).convert('RGBA')
a = logo.split()[3]
# first glyph = columns from the left until the first fully empty column run
w, h = logo.size
cols = [any(a.getpixel((x, y)) > 40 for y in range(0, 300, 2)) for x in range(w)]
x0 = cols.index(True); x1 = x0
while x1 < w and cols[x1]: x1 += 1
F = logo.crop((x0, 0, x1, 300))
F = F.crop(F.getbbox())

def tile(size, radius_ratio=0.22, rounded=True):
    s = size * 4
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded: d.rounded_rectangle((0, 0, s - 1, s - 1), int(s * radius_ratio), fill=ROSE)
    else: d.rectangle((0, 0, s, s), fill=ROSE)
    gh = int(s * 0.7); g = F.resize((max(1, int(F.width * gh / F.height)), gh), Image.LANCZOS)
    r = s * (0.03 if size <= 48 else 0.012)
    pad = int(r * 3); g = ImageOps.expand(g, pad, fill=(0, 0, 0, 0))
    al = g.split()[3].point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.GaussianBlur(r))
    al = al.point(lambda v: 255 if v > 70 else int(v * 255 / 70)).filter(ImageFilter.GaussianBlur(1.5))
    g = Image.new('RGBA', g.size, PETAL); g.putalpha(al)
    im.alpha_composite(g, ((s - g.width) // 2 - int(s * 0.05), (s - g.height) // 2))
    r = int(s * 0.07); cx, cy = int(s * 0.72), int(s * 0.24)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=BRICK)
    return im.resize((size, size), Image.LANCZOS)

tile(192).save(P('public/favicon.png'))
tile(512).save(P('public/icon-512.png'))
tile(180, rounded=False).convert('RGB').save(P('public/apple-touch-icon.png'))
tile(48).save(P('public/favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
if os.path.exists(P('public/favicon.svg')): os.remove(P('public/favicon.svg'))

# ---------- social cards ----------
plum_logo = Image.open(P('src/assets/brand/logo-plum.png')).convert('RGBA')
cards = {
  'home':               ('sophia-bouquet-cream.jpg', 'Florist · Denton, Manchester', 'No boring flowers', 'here.'),
  'shop':               ('bq-sophia-two.jpg', 'Order online', 'Pick a style. I’ll do', 'the rest.'),
  'hand-tied-bouquet':  ('bq-sophia-two.jpg', 'Hand-tied bouquets · from £50', 'Wrapped, boxed and', 'delivered.'),
  'vase-arrangement':   ('bq-sunflower-vase.jpg', 'Vase arrangements · from £50', 'Ready to put', 'down.'),
  'flower-subscription':('bq-sophia-seated.jpg', 'Subscriptions · from £30', 'Fresh flowers,', 'on repeat.'),
  'gift-voucher':       ('wreath-workshop.jpg', 'Gift vouchers · £50 to £150', 'Let them', 'choose.'),
  'weddings':           ('wedding-jewel-bouquet.jpg', 'Wedding flowers · 2027 diary open', 'Flowers for your', 'day.'),
  'workshops':          ('wreath-workshop.jpg', 'Floristry workshops', 'Make it with', 'me.'),
  'hen-party-workshops':('pumpkin-workshop.jpg', 'Hen party workshops', 'Flowers, fizz and', 'friends.'),
  'funeral-flowers':    ('funeral-garden-overhead.jpg', 'Funeral flowers', 'Made with', 'care.'),
  'events-business':    ('business-hatbox-showroom.jpg', 'Events & business flowers', 'Flowers that', 'work.'),
  'christmas-wreaths':  ('wreath-workshop.jpg', 'Christmas at Fia Florals', 'Wreaths and winter', 'blooms.'),
  'unique-florals':     ('unique-watering-can-sophia.jpg', 'Unique florals', 'Something a little bit', 'different.'),
  'dried-flowers':      ('dried-bouquet-held.jpg', 'Dried flowers', 'Flowers that', 'last.'),
  'floral-dog-collars': ('dog-collar-box.jpg', 'Floral dog collars', 'For the goodest', 'guests.'),
  'baby-showers':       ('baby-shower-pair.jpg', 'Baby shower flowers', 'Little jars, big', 'welcome.'),
  'gallery':            ('bq-sophia-two.jpg', 'Gallery', 'No two the', 'same.'),
  'about':              ('sophia-peony-portrait.jpg', 'Meet Sophia', 'Every bouquet is an', 'honour.'),
  'enquiries':          ('two-bouquets.jpg', 'Enquiries', 'Got an idea?', 'Tell me.'),
}
W, H, PW = 1200, 630, 560
eyeF = font('figtree.ttf', 22, 700)
footF = font('figtree.ttf', 22, 500)

def wrap(draw, text, f, maxw):
    words, lines, cur = text.split(), [], ''
    for wd in words:
        t = (cur + ' ' + wd).strip()
        if draw.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = wd
    lines.append(cur); return lines

for slug, (photo, eyebrow, head, accent) in cards.items():
    im = Image.new('RGB', (W, H), PETAL)
    ph = Image.open(P('src/assets/photos', photo)).convert('RGB')
    ph = ImageOps.fit(ph, (PW, H), Image.LANCZOS, centering=(0.5, 0.35))
    im.paste(ph, (W - PW, 0))
    d = ImageDraw.Draw(im)
    lx, maxw = 64, W - PW - 128
    lg = plum_logo.resize((230, int(230 * plum_logo.height / plum_logo.width)), Image.LANCZOS)
    im.paste(lg, (lx, 56), lg)
    # eyebrow with tracking
    x, y = lx, 250
    for ch in eyebrow.upper():
        d.text((x, y), ch, font=eyeF, fill=BRICK); x += d.textlength(ch, font=eyeF) + 3.5
    size = 64
    while True:
        hf = font('fraunces.ttf', size, 450, {'SOFT': 100, 'WONK': 1, 'opsz': 72})
        itf = font('fraunces-i.ttf', size, 450, {'SOFT': 100, 'WONK': 1, 'opsz': 72})
        lines = wrap(d, head, hf, maxw)
        last_w = d.textlength(lines[-1] + ' ', font=hf) + d.textlength(accent, font=itf)
        n = len(lines) + (1 if last_w > maxw else 0)
        if n <= 3 or size <= 44: break
        size -= 4
    y = 296; lh = int(size * 1.08)
    for i, ln in enumerate(lines):
        d.text((lx, y), ln, font=hf, fill=PLUM)
        if i == len(lines) - 1:
            if last_w <= maxw:
                d.text((lx + d.textlength(ln + ' ', font=hf), y), accent, font=itf, fill=BRICK)
            else:
                y += lh; d.text((lx, y), accent, font=itf, fill=BRICK)
        y += lh
    d.line((lx, H - 86, W - PW - 64, H - 86), fill=ROSE, width=2)
    d.text((lx, H - 66), 'fiaflorals.com', font=footF, fill=PLUM)
    t = 'Handmade in Manchester'
    d.text((W - PW - 64 - d.textlength(t, font=footF), H - 66), t, font=footF, fill=TEXT)
    im.save(P('src/assets/og', slug + '.jpg'), quality=88)
print('done', len(cards))
