# Design Guidelines - Portfolio Simples

## Design Approach
**Reference-Based Approach**: Inspirado em portfolios modernos minimalistas como Dribbble, Behance e o exemplo fornecido, com foco em simplicidade, clareza e impacto visual através de cores vibrantes em fundo escuro.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 240 10% 8% (deep navy-black)
- Background Secondary: 240 8% 12% (slightly lighter)
- Primary Accent: 280 85% 60% (vibrant purple/magenta)
- Secondary Accent: 320 80% 55% (pink accent)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 240 5% 65% (muted gray)
- Border: 240 10% 20% (subtle borders)

**Gradients**
- Hero Gradient: Radial gradient from primary accent (low opacity) to transparent
- Accent Gradient: Linear from 280 85% 60% to 320 80% 55%

### B. Typography

**Font Families**
- Headings: 'Inter' or 'Poppins' (Google Fonts) - clean, modern sans-serif
- Body: 'Inter' - consistent, readable

**Scale**
- Hero Title: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headings: text-3xl md:text-4xl, font-bold
- Subheadings: text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg
- Small Text: text-sm

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Container: max-w-6xl mx-auto px-6
- Component spacing: gap-6 or gap-8
- Card padding: p-6 or p-8

**Grid System**
- Skills: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Projects: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### D. Component Library

**Navigation**
- Fixed transparent navbar with backdrop-blur
- Logo/name on left, navigation links on right
- Smooth scroll to sections
- Highlight active section
- Mobile: Hamburger menu

**Hero Section**
- Centered layout with gradient background effect
- Circular profile image (w-32 h-32 md:w-40 md:h-40) with gradient border
- Name in large bold text
- Role/title in gradient text
- Short tagline
- Primary CTA button "Ver Projetos" + Secondary "Download CV"
- Social icons below (LinkedIn, GitHub, Email)

**About Section**
- Two-column layout: text content + decorative element or secondary photo
- Text in max-w-2xl for readability
- Highlight key achievements with accent color

**Skills Section**
- Grid of skill cards
- Each card: icon + technology name
- Subtle hover effect (scale + glow)
- Group by category if needed (Frontend, Backend, Tools)

**Projects Section**
- Card-based grid layout
- Each card: Project image/thumbnail, title, brief description, tech stack tags, "Ver Projeto" link
- Hover effect: lift card slightly, show overlay with more info
- Tags with accent background (low opacity)

**Contact Section**
- Centered content
- Heading + short message
- Contact methods (Email, Phone, Location) with icons
- Social links repeated
- Optional: Simple contact form (Name, Email, Message)

### E. Visual Elements

**Cards**
- Background: bg-[240_8%_12%] with border border-[240_10%_20%]
- Rounded corners: rounded-xl
- Subtle shadow: shadow-lg
- Padding: p-6

**Buttons**
- Primary: Gradient background with accent colors, text-white, px-8 py-3, rounded-full
- Secondary/Outline: border-2 with accent color, backdrop-blur-md bg-white/5, hover:bg-white/10

**Icons**
- Use Heroicons or Font Awesome (single library)
- Size: w-6 h-6 for standard, w-8 h-8 for emphasis
- Color: text-[280_85%_60%] for accents

**Animations**
- Minimal, subtle transitions
- Hover effects: transform scale-105 transition-transform duration-300
- Fade-in on scroll (optional, very subtle)
- Smooth scroll behavior

## Images

**Profile Photo**: Circular, professional headshot with gradient border effect - place in Hero section center

**Project Thumbnails**: 16:9 aspect ratio screenshots or mockups - place in each project card

**No large hero background image** - instead use gradient effects and geometric shapes for visual interest

## Accessibility
- Maintain WCAG AA contrast ratios despite dark theme
- Ensure all interactive elements have focus states (ring-2 ring-accent)
- Alt text for all images
- Semantic HTML structure

## Responsive Behavior
- Mobile-first approach
- Stack multi-column layouts to single column on mobile
- Reduce padding/spacing on small screens
- Hamburger menu for mobile navigation
- Touch-friendly button sizes (min 44x44px)