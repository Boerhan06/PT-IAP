import os

width = 1920
height = 1080
tile = 120  # 16 columns x 9 rows = exact 1920 x 1080
cols = width // tile
rows = height // tile

# Stepped silhouette: starting row (0=top, 8=bottom) for each column
# Mirrors the reference image: higher on the left, stepping down toward center-right, rising slightly on the right
start_rows = [2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 5, 5, 4, 4, 3, 3]

vertical_lines = []
for c in range(1, cols):
    x = c * tile
    vertical_lines.append(
        f'    <line x1="{x}" y1="0" x2="{x}" y2="{height}" stroke="#A78D78" stroke-opacity="0.14" stroke-width="1" />'
    )

tiles_svg = []
for c in range(cols):
    sr = start_rows[c]
    for r in range(sr, rows):
        x = c * tile
        y = r * tile
        # Subtle opacity gradient: top-most row of each column is softer/more translucent
        depth = r - sr
        if depth == 0:
            op = 0.45
        elif depth == 1:
            op = 0.68
        else:
            op = 0.85

        tiles_svg.append(
            f'    <g transform="translate({x}, {y})" opacity="{op}">\n'
            f'      <rect x="1.5" y="1.5" width="{tile - 3}" height="{tile - 3}" rx="10" fill="url(#tileGlassFill)" stroke="url(#tileBorderGrad)" stroke-width="1.2" />\n'
            f'      <rect x="6" y="6" width="{tile - 12}" height="{tile - 12}" rx="8" fill="url(#tileInnerBevel)" />\n'
            f'    </g>'
        )

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
    <!-- Clean Warm Porcelain Base -->
    <linearGradient id="canvasBase" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF8F5" />
      <stop offset="55%" stop-color="#F7F3EC" />
      <stop offset="100%" stop-color="#EFE6D8" />
    </linearGradient>

    <!-- Rich Warm Earth Ambient Glows Behind Glass Tiles (Uxintace Palette) -->
    <radialGradient id="glowPrimary" cx="38%" cy="88%" r="48%">
      <stop offset="0%" stop-color="#6E473B" stop-opacity="0.62" />
      <stop offset="40%" stop-color="#A78D78" stop-opacity="0.42" />
      <stop offset="75%" stop-color="#E1D4C2" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="glowLeft" cx="12%" cy="68%" r="40%">
      <stop offset="0%" stop-color="#A78D78" stop-opacity="0.45" />
      <stop offset="55%" stop-color="#E1D4C2" stop-opacity="0.24" />
      <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="glowRight" cx="84%" cy="78%" r="42%">
      <stop offset="0%" stop-color="#6E473B" stop-opacity="0.40" />
      <stop offset="50%" stop-color="#A78D78" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="glowDeepCore" cx="44%" cy="94%" r="28%">
      <stop offset="0%" stop-color="#291C0E" stop-opacity="0.34" />
      <stop offset="55%" stop-color="#6E473B" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#6E473B" stop-opacity="0" />
    </radialGradient>

    <!-- Frosted Beveled Glass Tile Gradients -->
    <linearGradient id="tileGlassFill" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58" />
      <stop offset="50%" stop-color="#FAF7F2" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#6E473B" stop-opacity="0.12" />
    </linearGradient>

    <linearGradient id="tileBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.85" />
      <stop offset="60%" stop-color="#E1D4C2" stop-opacity="0.40" />
      <stop offset="100%" stop-color="#A78D78" stop-opacity="0.28" />
    </linearGradient>

    <radialGradient id="tileInnerBevel" cx="30%" cy="25%" r="75%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.45" />
      <stop offset="65%" stop-color="#FFFFFF" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#6E473B" stop-opacity="0.08" />
    </radialGradient>

    <!-- Vertical Line Fade Mask -->
    <linearGradient id="vLineFade" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.2" />
      <stop offset="40%" stop-color="#FFFFFF" stop-opacity="1" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.4" />
    </linearGradient>
    <mask id="vLineMask">
      <rect width="{width}" height="{height}" fill="url(#vLineFade)" />
    </mask>
  </defs>

  <!-- 1. Clean Light Base -->
  <rect width="{width}" height="{height}" fill="url(#canvasBase)" />

  <!-- 2. Delicate Vertical Architectural Column Lines -->
  <g mask="url(#vLineMask)">
{chr(10).join(vertical_lines)}
  </g>

  <!-- 3. Warm Earth Ambient Glows Rising from Bottom -->
  <rect width="{width}" height="{height}" fill="url(#glowLeft)" />
  <rect width="{width}" height="{height}" fill="url(#glowRight)" />
  <rect width="{width}" height="{height}" fill="url(#glowPrimary)" />
  <rect width="{width}" height="{height}" fill="url(#glowDeepCore)" />

  <!-- 4. Stepped Frosted Glass Beveled Tiles -->
  <g id="glass-tiles">
{chr(10).join(tiles_svg)}
  </g>
</svg>
'''

out_path = os.path.join('nextapp', 'public', 'bg-glass-tiles.svg')
with open(out_path, 'w', encoding='utf-8') as f:
    f.write(svg_content.strip())
print("Generated", out_path, "size:", len(svg_content))
