import os

PINE = "#1F3A2E"
PINE_DARK = "#152820"
PINE_LIGHT = "#2C4F3D"
AMBER = "#D98E3C"
AMBER_LIGHT = "#EBAE68"
STONE = "#E7E4DC"
STONE_PAPER = "#F1EFE8"
INK = "#232323"
RUST = "#A13D2C"

OUT = "/home/claude/playarena-villa/public/images"

def tree(x, y, scale, color):
    return f'''<g transform="translate({x},{y}) scale({scale})">
      <polygon points="0,-60 -28,-10 -14,-10 -38,30 -18,30 -18,50 18,50 18,30 38,30 14,-10 28,-10" fill="{color}"/>
    </g>'''

def sky_scene(width, height, trees_color=PINE_LIGHT, sky=STONE_PAPER):
    trees = "".join([
        tree(width*0.08, height*0.62, 1.1, trees_color),
        tree(width*0.20, height*0.68, 0.8, PINE),
        tree(width*0.90, height*0.60, 1.3, trees_color),
        tree(width*0.98, height*0.70, 0.7, PINE),
    ])
    return f'''<rect width="{width}" height="{height}" fill="{sky}"/>
    <circle cx="{width*0.5}" cy="{height*0.22}" r="{height*0.5}" fill="{STONE}" opacity="0.5"/>
    {trees}'''

def room_svg(width, height, motif, accent, label):
    scene = sky_scene(width, height)
    if motif == "bed":
        interior = f'''
        <rect x="{width*0.28}" y="{height*0.55}" width="{width*0.44}" height="{height*0.28}" rx="6" fill="{STONE}"/>
        <rect x="{width*0.28}" y="{height*0.55}" width="{width*0.44}" height="{height*0.09}" rx="6" fill="{accent}"/>
        <rect x="{width*0.30}" y="{height*0.58}" width="{width*0.10}" height="{height*0.07}" rx="3" fill="{STONE_PAPER}"/>
        '''
    elif motif == "balcony":
        interior = f'''
        <rect x="{width*0.30}" y="{height*0.55}" width="{width*0.40}" height="{height*0.28}" fill="none" stroke="{accent}" stroke-width="4"/>
        <line x1="{width*0.36}" y1="{height*0.55}" x2="{width*0.36}" y2="{height*0.83}" stroke="{accent}" stroke-width="3"/>
        <line x1="{width*0.44}" y1="{height*0.55}" x2="{width*0.44}" y2="{height*0.83}" stroke="{accent}" stroke-width="3"/>
        <line x1="{width*0.52}" y1="{height*0.55}" x2="{width*0.52}" y2="{height*0.83}" stroke="{accent}" stroke-width="3"/>
        <line x1="{width*0.60}" y1="{height*0.55}" x2="{width*0.60}" y2="{height*0.83}" stroke="{accent}" stroke-width="3"/>
        '''
    elif motif == "veranda":
        interior = f'''
        <rect x="{width*0.22}" y="{height*0.60}" width="{width*0.56}" height="{height*0.06}" fill="{accent}"/>
        <rect x="{width*0.28}" y="{height*0.66}" width="{width*0.10}" height="{height*0.18}" fill="{PINE_DARK}"/>
        <rect x="{width*0.62}" y="{height*0.66}" width="{width*0.10}" height="{height*0.18}" fill="{PINE_DARK}"/>
        '''
    elif motif == "garden":
        interior = f'''
        <rect x="{width*0.15}" y="{height*0.78}" width="{width*0.70}" height="{height*0.10}" fill="{PINE_LIGHT}"/>
        <circle cx="{width*0.35}" cy="{height*0.74}" r="{height*0.05}" fill="{accent}"/>
        <circle cx="{width*0.65}" cy="{height*0.70}" r="{height*0.03}" fill="{AMBER_LIGHT}"/>
        '''
    elif motif == "bbq":
        interior = f'''
        <rect x="{width*0.15}" y="{height*0.78}" width="{width*0.70}" height="{height*0.10}" fill="{PINE_LIGHT}"/>
        <ellipse cx="{width*0.5}" cy="{height*0.72}" rx="{width*0.09}" ry="{height*0.03}" fill="{INK}"/>
        <rect x="{width*0.46}" y="{height*0.58}" width="{width*0.08}" height="{height*0.14}" fill="{accent}"/>
        <circle cx="{width*0.36}" cy="{height*0.55}" r="{height*0.015}" fill="{AMBER_LIGHT}"/>
        <circle cx="{width*0.40}" cy="{height*0.50}" r="{height*0.012}" fill="{AMBER_LIGHT}"/>
        <circle cx="{width*0.44}" cy="{height*0.46}" r="{height*0.01}" fill="{AMBER_LIGHT}"/>
        '''
    elif motif == "lawnwide":
        interior = f'''
        <rect x="{width*0.05}" y="{height*0.76}" width="{width*0.90}" height="{height*0.14}" fill="{PINE_LIGHT}"/>
        <ellipse cx="{width*0.30}" cy="{height*0.72}" rx="{width*0.08}" ry="{height*0.025}" fill="{INK}"/>
        <ellipse cx="{width*0.68}" cy="{height*0.72}" rx="{width*0.08}" ry="{height*0.025}" fill="{INK}"/>
        <rect x="{width*0.42}" y="{height*0.60}" width="{width*0.05}" height="{height*0.16}" fill="{accent}"/>
        '''
    else:
        interior = ""

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}">
  {scene}
  {interior}
  <rect x="0" y="0" width="{width}" height="{height}" fill="none" stroke="{PINE_DARK}" stroke-width="2" opacity="0.08"/>
</svg>'''

specs = [
    ("rooms/deluxe-1.svg", "bed", AMBER, "Deluxe Room"),
    ("rooms/deluxe-2.svg", "balcony", PINE, "Deluxe Room balcony"),
    ("rooms/family-1.svg", "veranda", AMBER, "Family Room"),
    ("rooms/mountain-1.svg", "balcony", RUST, "Mountain View Room"),
    ("rooms/garden-1.svg", "garden", PINE, "Garden Room"),
    ("lawn/single-1.svg", "bbq", AMBER, "Single Lawn"),
    ("lawn/double-1.svg", "lawnwide", PINE, "Double Lawn"),
]

os.makedirs(f"{OUT}/rooms", exist_ok=True)
os.makedirs(f"{OUT}/lawn", exist_ok=True)

for path, motif, accent, label in specs:
    svg = room_svg(640, 420, motif, accent, label)
    with open(f"{OUT}/{path}", "w") as f:
        f.write(svg)

print("done")
