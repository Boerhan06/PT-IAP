svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
    <!-- Background Sky Gradient: Clean luminous linen atmosphere -->
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF8F4" stop-opacity="0.95" />
      <stop offset="50%" stop-color="#F3ECE1" stop-opacity="0.90" />
      <stop offset="85%" stop-color="#ECE2D4" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#E4D6C4" stop-opacity="0.98" />
    </linearGradient>

    <!-- Warm Atmospheric Sun Flare Glow -->
    <radialGradient id="sunGlow" cx="65%" cy="30%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55" />
      <stop offset="50%" stop-color="#E1D4C2" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#E1D4C2" stop-opacity="0.0" />
    </radialGradient>

    <!-- Layer 1: Distant Skyline Silhouette (Soft Warm Taupe Sand) -->
    <linearGradient id="layer1Grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A78D78" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#BEB5A9" stop-opacity="0.35" />
    </linearGradient>

    <!-- Layer 2: Midground Skyline (Warm Chestnut / Clay Tone) -->
    <linearGradient id="layer2Grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6E473B" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#58372D" stop-opacity="0.48" />
    </linearGradient>

    <!-- Layer 3: Foreground Skyline (Deep Espresso Architectural Edge) -->
    <linearGradient id="layer3Grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3D2817" stop-opacity="0.50" />
      <stop offset="100%" stop-color="#24170B" stop-opacity="0.75" />
    </linearGradient>

    <!-- Delicate Architectural Window Pattern -->
    <pattern id="windowGrid1" width="16" height="24" patternUnits="userSpaceOnUse">
      <rect x="3" y="4" width="4" height="7" rx="0.5" fill="#FFFFFF" fill-opacity="0.35" />
      <rect x="10" y="4" width="4" height="7" rx="0.5" fill="#FFFFFF" fill-opacity="0.35" />
    </pattern>

    <pattern id="windowGrid2" width="20" height="28" patternUnits="userSpaceOnUse">
      <rect x="4" y="6" width="5" height="9" rx="0.5" fill="#E1D4C2" fill-opacity="0.30" />
      <rect x="12" y="6" width="5" height="9" rx="0.5" fill="#E1D4C2" fill-opacity="0.30" />
    </pattern>
  </defs>

  <!-- Canvas Atmosphere -->
  <rect width="1920" height="1080" fill="url(#skyGrad)" />
  <rect width="1920" height="1080" fill="url(#sunGlow)" />

  <!-- ============================================================== -->
  <!-- LAYER 1: DISTANT HIGH-RISE & ICONIC TOWERS (Softest depth) -->
  <!-- ============================================================== -->
  <path fill="url(#layer1Grad)" d="
    M 0,1080 L 0,540 L 40,540 L 40,460 L 120,410 L 150,460 L 150,1080 Z
    M 170,1080 L 170,490 L 250,490 L 250,1080 Z
    M 270,1080 L 270,390 L 330,350 L 390,390 L 390,1080 Z
    M 420,1080 L 420,240 Q 480,180 540,240 L 540,1080 Z
    M 560,1080 L 560,280 L 575,280 L 575,250 L 635,250 L 635,280 L 650,280 L 650,1080 Z
    M 602,250 L 602,150 L 608,150 L 608,250 Z
    M 670,1080 L 670,410 L 780,410 L 780,1080 Z
    M 800,1080 L 800,340 L 930,340 L 930,1080 Z
    M 950,1080 L 950,450 L 1010,410 L 1070,450 L 1070,1080 Z
    M 1090,1080 L 1090,260 L 1115,260 L 1115,190 L 1135,190 L 1135,130 L 1205,130 L 1205,190 L 1225,190 L 1225,260 L 1250,260 L 1250,1080 Z
    M 1167,130 L 1167,50 L 1173,50 L 1173,130 Z
    M 1280,1080 L 1280,360 L 1390,360 L 1390,1080 Z
    M 1420,1080 L 1420,420 L 1540,420 L 1540,1080 Z
    M 1560,1080 L 1560,400 Q 1620,340 1680,400 L 1680,1080 Z
    M 1710,1080 L 1710,440 L 1820,440 L 1820,1080 Z
    M 1840,1080 L 1840,470 L 1920,470 L 1920,1080 Z
  " />

  <!-- Windows accents for Layer 1 -->
  <rect x="435" y="270" width="90" height="320" fill="url(#windowGrid1)" opacity="0.35" />
  <rect x="1115" y="220" width="110" height="380" fill="url(#windowGrid1)" opacity="0.35" />

  <!-- ============================================================== -->
  <!-- LAYER 2: MIDGROUND COMMERCIAL & RESIDENTIAL SKYLINE -->
  <!-- ============================================================== -->
  <path fill="url(#layer2Grad)" d="
    M 0,1080 L 0,590 L 90,590 L 90,1080 Z
    M 80,1080 L 80,490 L 185,530 L 185,1080 Z
    M 175,1080 L 175,540 L 265,540 L 265,1080 Z
    M 250,1080 L 250,410 L 265,410 L 265,370 L 350,370 L 350,410 L 365,410 L 365,1080 Z
    M 305,370 L 305,290 L 311,290 L 311,370 Z
    M 355,1080 L 355,480 L 485,480 L 485,1080 Z
    M 470,1080 L 470,490 L 575,445 L 575,1080 Z
    M 560,1080 L 560,330 L 655,370 L 655,1080 Z
    M 640,1080 L 640,460 L 760,460 L 760,1080 Z
    M 745,1080 L 745,510 L 880,510 L 880,1080 Z
    M 865,1080 L 865,450 L 880,450 L 880,430 L 980,430 L 980,450 L 995,450 L 995,1080 Z
    M 980,1080 L 980,520 L 1035,490 L 1090,520 L 1090,1080 Z
    M 1075,1080 L 1075,440 L 1210,395 L 1210,1080 Z
    M 1195,1080 L 1195,480 L 1300,480 L 1300,1080 Z
    M 1285,1080 L 1285,520 L 1395,520 L 1395,1080 Z
    M 1380,1080 L 1380,410 L 1395,410 L 1395,390 L 1510,390 L 1510,410 L 1525,410 L 1525,1080 Z
    M 1510,1080 L 1510,490 L 1630,490 L 1630,1080 Z
    M 1615,1080 L 1615,450 L 1735,450 L 1735,1080 Z
    M 1720,1080 L 1720,540 L 1775,510 L 1830,540 L 1830,1080 Z
    M 1815,1080 L 1815,500 L 1920,500 L 1920,1080 Z
  " />

  <!-- Windows accents for Layer 2 -->
  <rect x="270" y="420" width="75" height="240" fill="url(#windowGrid2)" opacity="0.35" />
  <rect x="1100" y="440" width="90" height="220" fill="url(#windowGrid2)" opacity="0.35" />
  <rect x="1400" y="430" width="95" height="250" fill="url(#windowGrid2)" opacity="0.35" />

  <!-- ============================================================== -->
  <!-- LAYER 3: FOREGROUND SILHOUETTE (Deep architectural presence) -->
  <!-- ============================================================== -->
  <path fill="url(#layer3Grad)" d="
    M 0,1080 L 0,640 L 70,640 L 70,1080 Z
    M 60,1080 L 60,600 L 75,600 L 75,585 L 140,585 L 140,600 L 155,600 L 155,1080 Z
    M 145,1080 L 145,670 L 235,670 L 235,1080 Z
    M 225,1080 L 225,600 L 245,600 L 245,575 L 320,575 L 320,600 L 340,600 L 340,1080 Z
    M 270,575 L 270,555 L 295,555 L 295,575 Z
    M 330,1080 L 330,490 L 345,490 L 345,465 L 405,465 L 405,490 L 420,490 L 420,1080 Z
    M 372,465 L 372,390 L 378,390 L 378,465 Z
    M 410,1080 L 410,610 L 520,610 L 520,1080 Z
    M 510,1080 L 510,610 Q 565,550 620,610 L 620,1080 Z
    M 610,1080 L 610,680 L 685,680 L 685,1080 Z
    M 675,1080 L 675,630 L 775,630 L 775,1080 Z
    M 765,1080 L 765,555 Q 825,485 885,555 L 885,1080 Z
    M 875,1080 L 875,610 L 890,610 L 890,595 L 960,595 L 960,610 L 975,610 L 975,1080 Z
    M 965,1080 L 965,660 L 1045,660 L 1045,1080 Z
    M 1035,1080 L 1035,640 L 1050,640 L 1050,620 L 1115,620 L 1115,640 L 1130,640 L 1130,1080 Z
    M 1120,1080 L 1120,495 L 1225,545 L 1225,1080 Z
    M 1215,1080 L 1215,675 L 1270,675 L 1270,1080 Z
    M 1260,1080 L 1260,610 L 1280,610 L 1280,585 L 1395,585 L 1395,610 L 1415,610 L 1415,1080 Z
    M 1325,585 L 1325,565 L 1350,565 L 1350,585 Z
    M 1405,1080 L 1405,660 L 1475,660 L 1475,1080 Z
    M 1465,1080 L 1465,550 L 1480,550 L 1480,535 L 1585,535 L 1585,550 L 1600,550 L 1600,1080 Z
    M 1590,1080 L 1590,630 L 1605,630 L 1605,610 L 1670,610 L 1670,630 L 1685,630 L 1685,1080 Z
    M 1675,1080 L 1675,565 L 1785,565 L 1785,1080 Z
    M 1775,1080 L 1775,620 L 1850,620 L 1850,1080 Z
    M 1840,1080 L 1840,580 L 1920,580 L 1920,1080 Z
  " />

  <!-- Base Solid Anchor Strip -->
  <rect x="0" y="1020" width="1920" height="60" fill="url(#layer3Grad)" />
</svg>
'''

with open('nextapp/public/bg-city-skyline.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content.strip())
print("Regenerated bg-city-skyline.svg successfully")
