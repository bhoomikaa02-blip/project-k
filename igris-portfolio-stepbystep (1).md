# ⚔️ Igris Portfolio — Step by Step Build Guide
> Chain-labs.design level effects + Solo Leveling Igris 3D model
> Complete this file top to bottom. Don't skip steps.

---

## ✅ PHASE 0 — Before You Write Any Code

### Step 0.1 — Get the Igris 3D Model (FREE)
- [ ] Go to [sketchfab.com](https://sketchfab.com)
- [ ] Search: `Igris Solo Leveling`
- [ ] Filter: **Downloadable** ✅ + **Free** ✅
- [ ] If nothing good: search `Shadow Knight armor Solo Leveling`
- [ ] If still nothing: go to [meshy.ai](https://meshy.ai) → Text to 3D → Prompt:
  ```
  Shadow knight warrior in full black armor, dramatic heroic pose, 
  Solo Leveling anime style, dark fantasy, detailed helmet
  ```
- [ ] Download model as `.glb` format
- [ ] Rename file to `igris.glb`
- [ ] Save it somewhere you can find it (Desktop is fine for now)

### Step 0.2 — Get Free Sound Effects
- [ ] Go to [freesound.org](https://freesound.org)
- [ ] Search and download these 4 files:

| File to save as | Search term on Freesound |
|---|---|
| `slash.mp3` | `sword slash dark` |
| `whoosh.mp3` | `dark whoosh transition` |
| `footstep.mp3` | `heavy armor footstep` |
| `ambient.mp3` | `dark dungeon ambience loop` |

- [ ] All files downloaded and ready

### Step 0.3 — Install Tools on Your PC
- [ ] Node.js installed → check with `node -v` in terminal (need v18+)
- [ ] VS Code installed
- [ ] Git installed
- [ ] Open Cursor AI (or Claude / Windsurf — whichever you use)

---

## ✅ PHASE 1 — Project Setup

### Step 1.1 — Create the Project
Open terminal and run these **one by one**:
```bash
npm create vite@latest igris-portfolio -- --template react
cd igris-portfolio
npm install
```

### Step 1.2 — Install All Dependencies
```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing
npm install gsap lenis howler
npm install tailwindcss @tailwindcss/vite
```

### Step 1.3 — Setup Tailwind
Paste this prompt into AI:
```
Add Tailwind CSS v4 to this Vite + React project using @tailwindcss/vite plugin.
Update vite.config.js and add @import "tailwindcss" to index.css.
```

### Step 1.4 — Create the Folder Structure
Paste this into AI:
```
Create this exact folder and file structure in the src/ folder.
Create empty files, don't write any logic yet:

src/
  components/
    Loader.jsx
    Scene.jsx
    IgrisModel.jsx
    CustomCursor.jsx
  sections/
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Contact.jsx
  hooks/
    useSound.js
    useLenis.js
  shaders/
    shadowMaterial.js
  App.jsx
  main.jsx
  index.css
```

### Step 1.5 — Move Asset Files
- [ ] Copy `igris.glb` → `public/models/igris.glb`
- [ ] Copy all 4 sound files → `public/sounds/` folder
- [ ] Final structure should be:
```
public/
  models/
    igris.glb
  sounds/
    slash.mp3
    whoosh.mp3
    footstep.mp3
    ambient.mp3
```

### Step 1.6 — Verify Setup
```bash
npm run dev
```
- [ ] Browser opens at `localhost:5173`
- [ ] Default Vite React page shows (white screen with React logo is fine)
- [ ] No errors in terminal

---

## ✅ PHASE 2 — Loading Screen (Igris Runs In + Screen Slash)

> This is what the user sees FIRST before the portfolio loads.
> Igris runs in from right → slashes screen → site reveals.

### Step 2.1 — Build the Loader Component
Paste this EXACT prompt into AI:

```
Build Loader.jsx with this exact behaviour:

1. Full screen black overlay covers everything (z-index: 999)
2. Show text "LOADING THE SCENE" centered, white, letter-spaced, 
   Cinzel font (import from Google Fonts)
3. A thin purple progress bar at bottom fills from 0 to 100% over 2 seconds
4. After 2s: play slash.mp3 sound
5. Screen splits: top half slides UP (translateY -100vh), 
   bottom half slides DOWN (translateY +100vh)
   Both use GSAP with duration 0.7, ease: "power4.in"
6. After split completes: call props.onComplete() to unmount loader

Use these two divs for the split:
  <div className="screen-top"> and <div className="screen-bottom">

CSS for split divs:
  screen-top: position fixed, top 0, left 0, w-full, h-1/2, bg-black, z-index 998
  screen-bottom: position fixed, bottom 0, left 0, w-full, h-1/2, bg-black, z-index 998

Add a "CLICK TO ENABLE SOUND" button that must be clicked before 
the loader animation plays (browsers block autoplay audio).
Store sound enabled state. After click, hide the button and start the loader sequence.

Use Howler.js for the slash sound:
  import { Howl } from 'howler'
  const slashSound = new Howl({ src: ['/sounds/slash.mp3'], volume: 0.8 })
```

### Step 2.2 — Wire Loader into App.jsx
Paste into AI:
```
In App.jsx:
- Add state: const [isLoading, setIsLoading] = useState(true)
- If isLoading is true: render <Loader onComplete={() => setIsLoading(false)} />
- If isLoading is false: render the main site <Scene /> and sections
- Add a dark ambient background color to the root div: bg-black
```

### Step 2.3 — Test the Loader
- [ ] Run `npm run dev`
- [ ] Black screen appears with "LOADING THE SCENE"
- [ ] "Click to enable sound" button shows
- [ ] After clicking: progress bar fills, screen splits open
- [ ] ✅ Loader works → move to Phase 3

---

## ✅ PHASE 3 — Main 3D Scene (Igris Center Stage)

### Step 3.1 — Build the Shadow Shader Material
Paste into AI:
```
In src/shaders/shadowMaterial.js, export a function createShadowMaterial()
that returns a THREE.MeshStandardMaterial with:
  color: new THREE.Color(0x000000)
  emissive: new THREE.Color(0x4a0080)
  emissiveIntensity: 0.6
  roughness: 0.3
  metalness: 0.9
Import THREE from 'three'.
```

### Step 3.2 — Build IgrisModel.jsx
Paste into AI:
```
Build IgrisModel.jsx:

1. Load /public/models/igris.glb using useGLTF from @react-three/drei
2. In a useEffect, traverse ALL child meshes of the loaded scene:
   if child.isMesh → replace child.material with createShadowMaterial()
   (import createShadowMaterial from '../shaders/shadowMaterial')
3. Play the first animation if the model has animations 
   (use useAnimations from drei, call actions[Object.keys(actions)[0]]?.play())
4. Add scroll-based Y rotation:
   - import { useScroll } from '@react-three/drei'
   - const scroll = useScroll()
   - in useFrame: ref.current.rotation.y = scroll.offset * Math.PI * 2
5. Add mouse-reactive subtle rotation ON TOP of scroll rotation:
   - Track mouse position in a ref (mousemove listener in useEffect)
   - in useFrame: lerp rotation.y toward mouse.x * 0.3, rotation.x toward mouse.y * 0.15
   - Use THREE.MathUtils.lerp for smooth interpolation
6. Return <primitive object={scene} scale={2} position={[0, -1, 0]} />
   with a ref attached
```

### Step 3.3 — Build Scene.jsx
Paste into AI:
```
Build Scene.jsx:

1. Canvas setup:
   - style: position fixed, top 0, left 0, width 100vw, height 100vh, z-index 0
   - camera: position [0, 1.5, 5], fov 45
   - gl antialias: true
   - background: black (#000000)

2. Inside Canvas:
   <ScrollControls pages={5} damping={0.1}>
     <IgrisModel />
   </ScrollControls>

3. Lighting:
   - ambientLight intensity 0.05
   - pointLight position [0, 5, 2] color "#6a0dad" intensity 3
   - pointLight position [3, 2, 3] color "#200040" intensity 1.5
   - pointLight position [-3, 0, 2] color "#0a0020" intensity 1

4. Post processing (EffectComposer from @react-three/postprocessing):
   - Bloom: intensity 2, luminanceThreshold 0.1, luminanceSmoothing 0.9
   - Vignette: darkness 1.2, offset 0.1

5. Environment effects:
   - <fog attach="fog" args={['#000000', 8, 25]} />
   - <Sparkles count={200} scale={8} size={0.8} speed={0.2} color="#6a0dad" />

6. This component is position:fixed so it always stays in background
```

### Step 3.4 — Test the 3D Scene
- [ ] After loader: Igris 3D model appears in center
- [ ] Model is black/dark with purple glow
- [ ] Bloom effect creates purple haze around model
- [ ] Model subtly follows mouse movement
- [ ] ✅ Scene works → move to Phase 4

---

## ✅ PHASE 4 — Scroll Sections (Left/Right Panels)

> Sections float on top of the fixed 3D canvas.
> They slide in from left/right as user scrolls.
> Chain-labs style: glassmorphism panels, dark bg, minimal text.

### Step 4.1 — Setup the Scroll Wrapper in App.jsx
Paste into AI:
```
In App.jsx, after the <Scene /> (which is fixed):
Add a scrollable wrapper div with:
  - position: relative
  - height: 500vh  (5 scroll pages, matches ScrollControls pages={5})
  - z-index: 10
  - pointerEvents: none on the wrapper (so mouse events pass through to 3D)
  - pointerEvents: auto on each individual section panel

Inside this wrapper, place sections at these scroll positions:
  Hero:     top: 0vh
  About:    top: 100vh
  Skills:   top: 200vh
  Projects: top: 300vh
  Contact:  top: 400vh
```

### Step 4.2 — Build Hero Section
Paste into AI:
```
Build Hero.jsx:
- Position: absolute, top 0, left 0, width 100vw, height 100vh
- Centered content (flexbox)
- Large name heading: font Cinzel, white, very large (text-7xl or bigger)
- Subtitle: "Full Stack Developer & 3D Enthusiast"
  font Rajdhani, text-2xl, text-purple-400, letter-spacing wide
- Small tagline below: "I build things that move."
  text-gray-400, italic
- Animate in with GSAP on mount:
  name fades up from y:40 opacity:0 → y:0 opacity:1, delay 0.2
  subtitle same, delay 0.4
  tagline same, delay 0.6
- Add Google Fonts import in index.html:
  Cinzel (weights 400, 700, 900) and Rajdhani (weights 300, 400, 600)
```

### Step 4.3 — Build About Section
Paste into AI:
```
Build About.jsx with GSAP ScrollTrigger slide-in from LEFT:

Panel styles:
  position absolute, left 0, width 38vw, min-height 80vh
  background: rgba(0,0,0,0.75), backdropFilter blur(16px)
  border-right: 1px solid rgba(106,13,173,0.3)
  padding: 4rem 3rem
  color white

Content:
  - Small label: "// ABOUT" in purple, Rajdhani, uppercase, letter-spaced
  - Heading: "Who I Am" in Cinzel, text-4xl
  - Body text paragraph (3-4 lines about being a full stack dev who loves 3D/animation)
  - Inspired by: Bruno Simon, Solo Leveling, creative dev community
  - Currently: Open to opportunities

GSAP ScrollTrigger animation:
  - Initial state: x: "-100vw", opacity: 0
  - Animate to: x: "0vw", opacity: 1
  - scrollTrigger trigger: the panel itself
  - start: "top 80%", end: "top 30%"
  - scrub: 1.5
  - ease: "power3.out"
```

### Step 4.4 — Build Skills Section
Paste into AI:
```
Build Skills.jsx with GSAP ScrollTrigger slide-in from RIGHT:

Panel styles (mirror of About but RIGHT side):
  position absolute, right 0, width 38vw
  same glass bg as About
  border-left instead of border-right

Content:
  - Label: "// SKILLS"
  - Heading: "What I Know"
  - Skills displayed as pill/tag elements, NOT a list:
    Frontend: React, JavaScript, HTML/CSS, TypeScript
    3D & Animation: Three.js, React Three Fiber, GSAP, WebGL
    Backend: [leave placeholder — user fills in]
    Tools: Git, Figma, VS Code

  - Each skill pill:
    bg: rgba(106,13,173,0.2)
    border: 1px solid rgba(106,13,173,0.4)
    text: white, Rajdhani
    border-radius: 4px
    hover: bg purple glow, scale 1.05 (CSS transition)

GSAP ScrollTrigger:
  - Initial state: x: "100vw", opacity: 0
  - Animate to: x: "0vw", opacity: 1
  - scrub: 1.5, start: "top 80%"
```

### Step 4.5 — Build Projects Section
Paste into AI:
```
Build Projects.jsx with GSAP ScrollTrigger slide-in from LEFT:

Panel styles: same as About (left side)

Content:
  - Label: "// PROJECTS"
  - Heading: "What I've Built"
  - 3 project cards, each with:
      Project title (Cinzel font)
      1-line description (Rajdhani)
      Tech stack tags (same pill style as skills)
      Two buttons: "Live →" and "GitHub →"
        styled: bg transparent, border purple, text white
        hover: bg purple

  Use these placeholder projects (user replaces later):
    1. "Project Alpha" — A full-stack web app | React, Node.js, MongoDB
    2. "3D Showcase" — Interactive 3D portfolio piece | Three.js, GSAP, WebGL
    3. "API Engine" — REST API with auth | Node.js, Express, PostgreSQL

GSAP ScrollTrigger: same as About (from left, scrub 1.5)
```

### Step 4.6 — Build Contact Section
Paste into AI:
```
Build Contact.jsx with GSAP ScrollTrigger slide-in from RIGHT:

Panel styles: same as Skills (right side)

Content:
  - Label: "// CONTACT"  
  - Heading: "Let's Work Together"
  - Subtext: "Open to freelance, collabs, and full-time roles."
  - Social links as large icon buttons (use text/emoji if no icon lib):
      📧 Email → mailto:youremail@gmail.com
      🐙 GitHub → github.com/yourusername  
      💼 LinkedIn → linkedin.com/in/yourusername
      🐦 Twitter/X → x.com/yourusername
  - Each link: block element, full width, border-bottom purple 
    hover: text purple, translate-x 8px (CSS transition)
  - At bottom: small copyright text "© 2025 [Your Name]"

GSAP ScrollTrigger: same as Skills (from right, scrub 1.5)
```

### Step 4.7 — Test All Sections
- [ ] Hero text shows on load
- [ ] Scroll down → About panel slides in from left
- [ ] Continue scrolling → Skills slides from right
- [ ] Continue → Projects from left
- [ ] Continue → Contact from right
- [ ] Igris rotates throughout the whole scroll
- [ ] ✅ All sections work → move to Phase 5

---

## ✅ PHASE 5 — Chain-Labs Signature Effects

> These are what make it feel like an award-winning site.
> Do these AFTER all sections are working.

### Step 5.1 — Custom Cursor
Paste into AI:
```
Build CustomCursor.jsx:
1. Hide the default cursor: add "cursor: none" to body in CSS
2. Create a div that follows mouse position
3. Two elements:
   - Outer ring: 40px circle, border 1px solid rgba(106,13,173,0.6), 
     follows mouse with 0.1 lag (lerp), position fixed, pointer-events none
   - Inner dot: 6px filled circle #6a0dad, follows mouse instantly
4. On hover over buttons/links (add class "hoverable" to them):
   - Outer ring scales to 2x and fills with rgba(106,13,173,0.2)
   - Use GSAP for all transitions, duration 0.3
5. On click: quick scale down to 0.8 then back, duration 0.1
6. Render this in App.jsx outside everything else
```

### Step 5.2 — Sound on Scroll Sections
Paste into AI:
```
In src/hooks/useSound.js, create and export these:

import { Howl } from 'howler'

const sounds = {
  whoosh: new Howl({ src: ['/sounds/whoosh.mp3'], volume: 0.4 }),
  ambient: new Howl({ src: ['/sounds/ambient.mp3'], volume: 0.15, loop: true }),
}

export const playWhoosh = () => sounds.whoosh.play()
export const startAmbient = () => {
  if (!sounds.ambient.playing()) sounds.ambient.play()
}
export const stopAmbient = () => sounds.ambient.stop()

Then in each section's ScrollTrigger onEnter callback:
  onEnter: () => playWhoosh()

Start ambient sound after the loader's "Click to enable sound" is clicked.
```

### Step 5.3 — Scroll Progress Indicator
Paste into AI:
```
Add a vertical scroll progress bar on the RIGHT edge of the screen:
- position: fixed, right: 0, top: 0
- width: 3px, height: 100vh
- background: rgba(106,13,173,0.15)
- Inner bar: same width, background #6a0dad
  height updates dynamically based on scroll position percentage
  use requestAnimationFrame or a GSAP ticker for smooth update
- z-index: 50
- Add 5 small dot indicators evenly spaced (one per section)
  dots light up purple as that section becomes active
```

### Step 5.4 — Page Title Flicker Effect
Paste into AI:
```
Add this effect to the Hero heading (the big name text):
- On mount, play a "glitch flicker" animation using GSAP:
  randomize opacity between 0 and 1 rapidly for 0.4 seconds
  then settle to opacity 1
  
  gsap.fromTo(nameRef.current, 
    { opacity: 0 },
    { 
      opacity: 1, 
      duration: 0.05,
      repeat: 8,
      yoyo: true,
      ease: "none",
      onComplete: () => gsap.set(nameRef.current, { opacity: 1 })
    }
  )

This gives a TV-turning-on / shadow world reveal vibe.
```

### Step 5.5 — Smooth Scroll with Lenis
Paste into AI:
```
In src/hooks/useLenis.js:

import Lenis from 'lenis'
import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
    }
  }, [])
}

Call useLenis() inside App.jsx at the top level.
This replaces native scroll with buttery smooth scroll like chain-labs.
```

---

## ✅ PHASE 6 — Fill In Your Real Content

### Step 6.1 — Replace All Placeholder Text
Go through each section file and update:

**Hero.jsx**
- [ ] Replace name with your actual name
- [ ] Update tagline to something personal

**About.jsx**  
- [ ] Write 3-4 sentences about yourself
- [ ] Update "inspired by" and "currently" sections

**Skills.jsx**
- [ ] Add your actual backend stack
- [ ] Remove skills you don't have, add ones you do

**Projects.jsx**
- [ ] Replace 3 placeholder projects with your real projects
- [ ] Add actual GitHub and live links

**Contact.jsx**
- [ ] Replace all social links with your real ones
- [ ] Update email address

### Step 6.2 — Set Document Title and Favicon
Paste into AI:
```
In index.html:
- Set <title> to "[Your Name] — Portfolio"
- Add a favicon (use a purple sword emoji 🗡️ converted to favicon,
  or use: <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚔️</text></svg>">)
- Add Google Fonts link:
  https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Rajdhani:wght@300;400;600&display=swap
```

---

## ✅ PHASE 7 — Performance & Polish

### Step 7.1 — Optimize 3D Model
If the site lags, paste into AI:
```
Add these performance optimizations to Scene.jsx and IgrisModel.jsx:
1. Add frameloop="demand" to Canvas (only renders when something changes)
2. In IgrisModel, add dispose() cleanup in useEffect return
3. Reduce Bloom luminanceThreshold to 0.3 if fps drops
4. Add <AdaptiveDpr pixelated /> inside Canvas from @react-three/drei
5. Add <AdaptiveEvents /> inside Canvas
These prevent GPU overload on lower-end machines.
```

### Step 7.2 — Mobile Responsive Check
Paste into AI:
```
Make these mobile adjustments (screen width < 768px):
1. Hero text: reduce font size to text-4xl
2. About/Skills/Projects/Contact panels: width 90vw, centered (not left/right)
3. Panels stack vertically instead of left/right
4. IgrisModel scale: reduce from 2 to 1.4
5. Sparkles count: reduce from 200 to 80
6. Disable mouse-reactive rotation on mobile (touch devices)
   Check: window.innerWidth < 768 before adding mousemove listener
```

### Step 7.3 — Final Visual Polish
Paste into AI:
```
Add these finishing touches:
1. Add a thin horizontal purple line (1px, rgba(106,13,173,0.4)) 
   as a separator at the very bottom of each section panel
2. On ALL buttons: add a subtle purple box-shadow on hover
   box-shadow: 0 0 20px rgba(106,13,173,0.5)
3. Add text-shadow to the hero name:
   text-shadow: 0 0 40px rgba(106,13,173,0.8)
   (makes the name glow like Igris's shadow energy)
4. Make the scroll sections slightly staggered:
   each panel's scrollTrigger start offset by +50px from previous
   so they don't all snap in at same time
```

---

## ✅ PHASE 8 — Deploy for Free

### Step 8.1 — Build for Production
```bash
npm run build
```
- [ ] No errors in terminal
- [ ] `dist/` folder created

### Step 8.2 — Deploy to Vercel (Recommended)
- [ ] Go to [vercel.com](https://vercel.com) → Sign up with GitHub
- [ ] Push your project to a GitHub repo:
  ```bash
  git init
  git add .
  git commit -m "igris portfolio first deploy"
  git remote add origin YOUR_GITHUB_REPO_URL
  git push -u origin main
  ```
- [ ] In Vercel: New Project → Import your GitHub repo → Deploy
- [ ] ✅ Live URL in 2 minutes

### Step 8.3 — Custom Domain (Optional, Free with Vercel)
- [ ] In Vercel project settings → Domains
- [ ] Add `yourname.dev` or `yourname.vercel.app` (free subdomain)

---

## 🐛 Common Bugs & Fixes

| Bug | Fix |
|---|---|
| Igris model doesn't appear | Check exact path: `/public/models/igris.glb` — must be in `public/` not `src/` |
| Model is grey/white not black | The traverse useEffect didn't run — add `[scene]` to dependency array |
| No purple glow | Bloom needs `luminanceThreshold` lower than model's emissive value — try 0.05 |
| Scroll doesn't rotate Igris | `ScrollControls` must WRAP `IgrisModel` inside Canvas |
| Sections don't slide in | GSAP ScrollTrigger needs `gsap.registerPlugin(ScrollTrigger)` at top of file |
| Sound doesn't play | Must be inside user interaction handler (onClick) — browser blocks autoplay |
| Lenis breaks ScrollTrigger | Make sure `lenis.on('scroll', ScrollTrigger.update)` is added |
| Site is slow/laggy | Add `frameloop="demand"` to Canvas, reduce Bloom intensity, reduce Sparkles count |
| Panels overlap 3D model | Sections z-index: 10, Canvas z-index: 0, pointerEvents: none on scroll wrapper |
| Mobile looks broken | Add the mobile adjustments from Phase 7.2 |

---

## 📚 If You Get Stuck — Resources

| Topic | Link |
|---|---|
| Three.js basics | [threejs.org/docs](https://threejs.org/docs) |
| React Three Fiber | [r3f.docs.pmnd.rs](https://r3f.docs.pmnd.rs) |
| GSAP ScrollTrigger | [gsap.com/docs/v3/Plugins/ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) |
| Lenis docs | [github.com/darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) |
| Free 3D models | [sketchfab.com](https://sketchfab.com/search?features=downloadable&price=0) |
| AI 3D generation | [meshy.ai](https://meshy.ai) |
| Free SFX | [freesound.org](https://freesound.org) |
| Bruno's course | [threejs-journey.com](https://threejs-journey.com) |
| Chain-labs on Awwwards | [awwwards.com/sites/chain-labs](https://www.awwwards.com/sites/chain-labs) |

---

## 🗂️ Quick Prompt Reference (Copy-Paste to AI)

| What you need | Say this to AI |
|---|---|
| Something broke | "Here is my [filename] code: [paste code]. I'm getting this error: [paste error]. Fix it." |
| Effect not working | "The GSAP ScrollTrigger animation in [section] isn't triggering. Here's the code: [paste]. Debug and fix." |
| Igris shader wrong | "The shadow material isn't applying to all meshes of my GLB model. Here's IgrisModel.jsx: [paste]. Fix the traverse logic." |
| New section needed | "Add a new section called [name] following the same pattern as About.jsx. It should slide in from [left/right] and contain [content]." |
| Performance bad | "My Three.js scene is running at low FPS. Here's Scene.jsx: [paste]. Optimize it without breaking the visual effects." |

---

*Complete each checkbox before moving to the next phase.*
*Built for: [Your Name] | Vision: Igris Portfolio, Chain-Labs level | Stack: Vite + R3F + GSAP + Lenis* ⚔️🖤
