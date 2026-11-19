import math

width, height = 1600, 1200
cx, cy = 800, 600

# Number of contour rings
num_rings = 24
max_radius = 1150
min_radius = 35

svg_layers = []

# Generate concentric wavy paths from outside in
for i in range(num_rings, 0, -1):
    r_base = min_radius + (max_radius - min_radius) * (i / num_rings)
    points = []
    num_pts = 160
    for j in range(num_pts):
        angle = 2 * math.pi * (j / num_pts)
        # Organic undulation: smooth harmonics matching the uploaded image
        wave1 = math.sin(3 * angle + i * 0.42) * (20 + i * 2.2)
        wave2 = math.cos(5 * angle - i * 0.28) * (14 + i * 1.5)
        wave3 = math.sin(7 * angle + 1.25) * (8 + i * 0.7)
        wave4 = math.cos(2 * angle + i * 0.15) * (24 + i * 1.8)
        r = r_base + wave1 + wave2 + wave3 + wave4
        x = cx + r * math.cos(angle)
        y = cy + r * math.sin(angle)
        points.append((x, y))
    
    # Smooth bezier curves or dense polygon points
    d_parts = [f'M {points[0][0]:.1f},{points[0][1]:.1f}']
    for k in range(1, len(points)):
        p_prev = points[k-1]
        p_curr = points[k]
        mid_x = (p_prev[0] + p_curr[0]) / 2
        mid_y = (p_prev[1] + p_curr[1]) / 2
        d_parts.append(f'Q {p_prev[0]:.1f},{p_prev[1]:.1f} {mid_x:.1f},{mid_y:.1f}')
    d_parts.append('Z')
    d = ' '.join(d_parts)
    
    # Gradient tint: Clean paper white layers with subtle Cream Linen depth
    t = i / num_rings
    r_col = int(255 - t * 14)
    g_col = int(253 - t * 18)
    b_col = int(250 - t * 24)
    fill_hex = f'#{r_col:02x}{g_col:02x}{b_col:02x}'
    
    svg_layers.append(f'  <path d="{d}" fill="{fill_hex}" filter="url(#topo-shadow)" stroke="#BEB5A9" stroke-width="0.75" stroke-opacity="0.35" />')

# Center innermost island
svg_layers.append(f'  <circle cx="{cx}" cy="{cy}" r="{min_radius}" fill="#FFFFFF" filter="url(#topo-shadow)" stroke="#BEB5A9" stroke-width="0.75" stroke-opacity="0.4" />')

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
    <filter id="topo-shadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="2.5" stdDeviation="3.5" flood-color="#291C0E" flood-opacity="0.055" />
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="#E3DACF" />
''' + '\n'.join(svg_layers) + '\n</svg>'

out_path = r'd:\Projek\2026\PT-IAP\nextapp\public\bg-topography.svg'
with open(out_path, 'w', encoding='utf-8') as f:
    f.write(svg_content)

print(f"Generated {out_path} with {num_rings} contour rings!")
