# Draws the roofers page artwork (roof-pages.svg, house.svg, hero-roofers.svg).
# Run from the repo root, then node tools/illustrations/render.js
import random
random.seed(4)
def tiles(x0,y0,x1,y1,sk0,sk1,w=26,h=16,c=('#7a2f28','#87362d','#6d2923','#923d32')):
    # parallelogram roof slope: top edge x0..x1 at y0, bottom edge x0-sk0..x1+sk1 at y1
    out=[];y=y0;r=0
    while y<y1:
        t=(y-y0)/(y1-y0);t2=(min(y+h,y1)-y0)/(y1-y0);a=x0-sk0*t2;b=x1+sk1*t2
        x=a-(w/2 if r%2 else 0)
        while x<b:
            xa,xb=max(x,a),min(x+w,b)
            if xb-xa>2: out.append(f'<path d="M{xa:.1f} {y:.1f}H{xb:.1f}V{min(y+h-4,y1):.1f}Q{(xa+xb)/2:.1f} {min(y+h+2,y1+3):.1f} {xa:.1f} {min(y+h-4,y1):.1f}Z" fill="{random.choice(c)}" stroke="#4b1a16" stroke-width="1"/>')
            x+=w
        y+=h-3;r+=1
    return ''.join(out)
def win(x,y,w,h):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="#f3ece4"/><rect x="{x+6}" y="{y+6}" width="{w-12}" height="{h-12}" fill="#f0b765"/><rect x="{x+6}" y="{y+6}" width="{w-12}" height="{(h-12)*.45}" fill="#f7cf8c"/><path d="M{x+w/2} {y+4}V{y+h-4}M{x+4} {y+h*.45}H{x+w-4}" stroke="#f3ece4" stroke-width="5"/><rect x="{x-5}" y="{y+h}" width="{w+10}" height="7" fill="#d9cfc4"/>'
bricks=''.join(f'<path d="M{230+(20 if r%2 else 0)+c*40} {372+r*14}v14" stroke="#6b4335" stroke-width="1.2"/>' for r in range(19) for c in range(12))+''.join(f'<path d="M230 {372+r*14}H710" stroke="#6b4335" stroke-width="1.2"/>' for r in range(19))
P=[ # number, x,y
(1,470,235),(2,632,284),(3,318,150),(4,836,452),(5,238,376)]
marks=''.join(f'<g><circle cx="{x}" cy="{y}" r="22" fill="#E01717" stroke="#fff" stroke-width="4"/><text x="{x}" y="{y+8}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="23" fill="#fff">{n}</text></g>' for n,x,y in P)
def draw(marks):return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 680" width="1000" height="680">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0a10"/><stop offset=".62" stop-color="#5a1f22"/><stop offset="1" stop-color="#a8493a"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient><clipPath id="wall"><rect x="230" y="372" width="480" height="260"/></clipPath></defs>
<rect width="1000" height="680" fill="url(#sky)"/>
<path d="M0 520V430l60-46 62 46v-30l58-44 60 44v220H0zM760 640V420l70-54 72 54 30-22 68 50v192z" fill="#2a1013" opacity=".85"/>
<rect y="626" width="1000" height="54" fill="#1a0b0c"/><path d="M0 632q28-34 60-10 26-30 58-4 30-24 56 12zM930 632q22-32 70-14v16z" fill="#241a12"/>
<!-- flat-roofed extension -->
<rect x="710" y="470" width="220" height="162" fill="#b9aa98"/><rect x="710" y="470" width="220" height="162" fill="url(#sh)"/>
<rect x="700" y="446" width="244" height="14" fill="#4a4c50"/><rect x="700" y="458" width="244" height="14" fill="#2f3034"/>
<rect x="760" y="438" width="96" height="10" fill="#9bb7c4"/><rect x="752" y="444" width="112" height="6" fill="#6d7378"/>
<rect x="744" y="500" width="156" height="132" fill="#2c2d30"/><rect x="752" y="508" width="66" height="124" fill="#f0b765"/><rect x="826" y="508" width="66" height="124" fill="#f4c57c"/>
<!-- main walls -->
<rect x="230" y="372" width="480" height="260" fill="#8a5a47"/><g clip-path="url(#wall)" opacity=".75">{bricks}</g><rect x="230" y="372" width="480" height="260" fill="url(#sh)"/><rect x="230" y="372" width="480" height="16" fill="#000" opacity=".28"/>
{win(276,408,92,82)}{win(424,408,92,82)}{win(572,408,92,82)}{win(276,528,92,84)}{win(572,528,92,84)}
<rect x="424" y="520" width="92" height="112" fill="#f3ece4"/><rect x="432" y="528" width="76" height="104" fill="#7d1518"/><rect x="444" y="540" width="52" height="30" fill="#f0b765"/><circle cx="498" cy="586" r="4" fill="#f3d9a0"/>
<!-- chimney -->
<rect x="286" y="118" width="66" height="116" fill="#8a5a47"/><path d="M286 134H352M286 150H352M286 166H352M286 182H352M286 198H352" stroke="#6b4335" stroke-width="1.4"/><rect x="278" y="106" width="82" height="14" fill="#c8b9a8"/><path d="M294 106l4-28h14l4 28zM324 106l4-28h14l4 28z" fill="#b5593f"/>
<!-- roof -->
<path d="M290 190H650L738 366H202Z" fill="#4b1a16"/>{tiles(290,192,650,364,86,86)}
{''.join(f'<path d="M{286+i*37} 194q0-13 18.5-13t18.5 13z" fill="#a3483a" stroke="#4b1a16" stroke-width="1.5"/>' for i in range(10))}
<path d="M278 178h82v34l-12 0v8h-14v-8h-14v8h-14v-8h-14v8h-14z" fill="#a9adb3" stroke="#7b8086" stroke-width="1.5"/>
<!-- slipped tile and gap -->
<path d="M560 277h26v13q-13 6-26 0z" fill="#170606"/><g transform="rotate(17 580 312)"><path d="M562 300h26v13q-13 6-26 0z" fill="#b5503f" stroke="#4b1a16"/></g>
<!-- fascia, gutter, downpipe -->
<rect x="204" y="362" width="532" height="9" fill="#f3ece4"/><path d="M198 366H742v6q-4 9-12 9H210q-8 0-12-9z" fill="#26272b"/><path d="M218 380v14l14 12v226" fill="none" stroke="#26272b" stroke-width="10"/>
{marks}</svg>'''
D='tools/illustrations/'
random.seed(4);open(D+'roof-pages.svg','w').write(draw(marks))
plain=draw('');open(D+'house.svg','w').write(plain)
# hero: the house alone on the page's own dark ground
k=plain.index('<path d="M0 520V');k2=plain.index('<!-- flat-roofed');head=plain[plain.index('<defs>'):plain.index('</defs>')+7]
body=plain[k2:plain.rindex('</svg>')]
open(D+'hero-roofers.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 864" width="1536" height="864">{head}<defs><radialGradient id="glow" cx=".73" cy=".5" r=".45"><stop offset="0" stop-color="#6b1f20"/><stop offset=".55" stop-color="#2a0a0c"/><stop offset="1" stop-color="#0d0101"/></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0101" stop-opacity="0"/><stop offset="1" stop-color="#0d0101"/></linearGradient></defs><rect width="1536" height="864" fill="#0d0101"/><rect width="1536" height="864" fill="url(#glow)"/><g transform="translate(700 130) scale(.86)">{body}</g><rect y="673" width="1536" height="191" fill="#0d0101"/><rect y="560" width="1536" height="114" fill="url(#fl)" opacity=".75"/></svg>')

