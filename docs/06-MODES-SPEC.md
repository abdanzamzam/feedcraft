# Modes — Generator Specifications

## Mode Index

| # | ID | Name | Icon | Tier | Desc |
|---|-----|------|------|------|------|
| 1 | `banner` | Design Feeds | 🎨 | Basic | Banner iklan produk/brand |
| 2 | `carousel` | Carousel Feeds | 📊 | Basic | Multi-slide carousel Instagram |
| 3 | `gridfeed` | 9 Feed Konsisten | 🗂️ | Basic | 9-grid Instagram aesthetic |
| 4 | `thumbnail` | YouTube | ▶️ | Basic | YouTube thumbnail |
| 5 | `typography` | Ads | 💬 | Basic | Typography/text-based ads |
| 6 | `copywriting` | Copy Writing | ✍️ | Basic | AI copywriting prompt |
| 7 | `facecard` | Face Card | 🪪 | Basic | Personal brand card |
| 8 | `menufb` | Menu F&B | 🍽️ | Basic | Food & beverage menu |
| 9 | `logoaffiliate` | Logo Affiliate | 🏷️ | Reseller | Logo design untuk affiliate |
| 10 | `tryonaffiliate` | Try-On Affiliate | 👔 | Reseller | Try-on product visualization |
| 11 | `reviewaffiliate` | Review Affiliate | ⭐ | Reseller | Product review konten |
| 12 | `storyboardaffiliate` | Storyboard Affiliate | 🎬 | Reseller | Scene-by-scene storyboard |

> **Catatan:** Mode 9-12 hanya muncul untuk user dengan tier `reseller`.

---

## Mode 1: Banner / Design Feeds

### Sections & Fields

#### A. Brand & Product Info
| Field | Type | Options/Example |
|-------|------|-----------------|
| Brand Name | Text | "Cherryelle Patisserie" |
| Tagline | Text | "artisan since 2020" |
| Description | Textarea | "French-inspired patisserie..." |
| Product Name | Text | "Croissant Deluxe" |
| Product Category | Select | Fashion, Food, Tech, Beauty, Health, Service, Education, Property, Automotive, Other |

#### B. Product Features
| Field | Type | Description |
|-------|------|-------------|
| Main Benefit | Text | 1 sentence, max 14 words |
| Secondary Benefits | Textarea | Bullet list format |
| Problem Solved | Text | Pain point customer |
| Pain Point | Text | Detail pain point |
| Unique Selling Point | Text | Differentiator |

#### C. Layout & Multi-Image
| Field | Type | Options |
|-------|------|---------|
| Banner Style | Select | Professional, Luxury, Playful, Minimalist, Bold, Cinematic, Vintage, Modern |
| Layout Type | Select | Product Hero, Split Layout, Background Feature, Grid Layout, Full Bleed |
| Image Count | Number (1-6) | How many product images |
| Image Position | Select | Right, Left, Center, Bottom, Full Background |
| Human Element | Toggle | Use model/creator? |
| — Character Type | Select | Male, Female, Diverse, Couple, Family |
| — Pose | Select | Holding product, Using product, Pointing, Confident, Casual, Lifestyle |
| — Framing | Select | Close-up, Half body, Full body, Cropped |

#### D. Style & Visual
| Field | Type | Options |
|-------|------|---------|
| Aspect Ratio | Select | 4:5, 1:1, 9:16, 16:9, 3:4, 2:3, 1.91:1, 4:3 |
| Design Style | Select | Luxury Editorial, Clean Minimal, Bold Street, Vintage Retro, Tech Modern, Organic Natural, High Fashion, Playful Bright |
| Lighting | Select | Soft Studio, Dramatic, Natural, Golden Hour, Neon, Flat, Cinematic |
| Color Palette | Select | 12 presets (Monochrome, Warm Sunset, Cool Mint, etc.) + Custom HEX |
| — Custom Primary | Color | #hex |
| — Custom Secondary | Color | #hex |
| — Custom Accent | Color | #hex |
| Typography | Select | Bold Sans, Luxury Serif, Modern Geometric, Rounded Friendly, Handwritten, Retro Vintage, Thin Elegant, Editorial Serif, Minimal Uppercase, Playful Bubble, Futuristic Angular, Artisan Handmade |
| Trust Element | Toggle | Show rating/sold/verified |
| — Trust Text | Select | "⭐ 4.9 ★ Terlaris", "🔥 500+ Sold", "✓ Verified Premium Quality", "👑 Top Rated Seller" |

#### E. CTA
| Field | Type | Options |
|-------|------|---------|
| CTA Text | Text | "Shop Now", "Order Sekarang" |
| CTA Style | Select | Modern Rounded, Classic Outline, Bold Filled, Minimal Text, Gradient Pill |
| CTA Placement | Select | Bottom Center, Bottom Right, Center, Full Width, Top Right |

### Prompt Output Structure
```
=== TASK ===
A professional promotional banner for {brand}
Aspect ratio: {ratio}
Style: {designStyle}

=== BRAND & PRODUCT ===
Brand: {brandName}
Tagline: {tagline}
Product: {productName}
Category: {category}
Main Benefit: {mainBenefit}
Call-to-action: {ctaText}

=== ART DIRECTION ===
Color Palette: {palette}
Lighting: {lighting}
Typography: {typography}
Design Style: {designStyle}

{humanElement section if enabled}

=== CRITICAL RULES ===
- NO generic AI poster look
- NO flat poster look
- NO template canva feel
- NO unreadable typography
- {other negative rules}
```

---

## Mode 2: Carousel Feeds

### Sections & Fields

#### A. Carousel Type & Slides
| Field | Type | Options |
|-------|------|---------|
| Template Type | Select | News/Update, Product Launch, Tutorial/How-To, Story Telling, Listicle, Before-After, Comparison, Behind the Scenes |
| Total Slides | Select | 3, 4, 5, 6, 7 |

#### B. Brand & Product Info (same as banner)

#### C. Per-Slide Content (dynamic based on type)
- Slide 1 (Cover): Headline, image layout
- Slide 2-N: Content per slide (headline, body, image position)
- Last Slide: CTA, closing

#### D. Style & Visual
- Visual consistency settings
- Color mood
- Typography
- CTA per slide or global

---

## Mode 3: 9 Feed Konsisten (Grid)

### Fields
| Field | Type | Description |
|-------|------|-------------|
| Brand Name | Text | |
| Product Name | Text | |
| Grid Theme | Select | Minimal Product, Lifestyle, Flatlay, Typography Focus, Color Block, Pattern Grid |
| Color Palette | Select | 12 presets |
| Feed Style | Select | Consistent, Alternating, Story-telling |
| Hashtags | Text | For caption generation |

### Output
> Structured prompt for 9 cohesive Instagram feed posts with consistent visual identity.

---

## Mode 4: YouTube Thumbnail

### Sections & Fields

#### A. Video Core
| Field | Type | Options |
|-------|------|---------|
| Title | Text | Video title |
| Channel Name | Text | |
| Mood | Select | Cinematic, Energetic, Mysterious, Educational, Shocking, Funny, Minimalist, Dramatic |

#### B. Visual Direction
| Field | Type | Options |
|-------|------|---------|
| Camera System | Select | Close-up Face, Medium Shot, Wide Shot, Macro, POV |
| Lighting | Select | Studio Soft, Dramatic Side, Ring Light, Natural, Neon, Backlit |
| Environment | Select | Studio, Outdoor, Office, Kitchen, Dark Room, Nature, City |

#### C. Composition
| Field | Type | Options |
|-------|------|---------|
| Face Expression | Select | Surprised, Happy, Serious, Intense, Laughing, Curious |
| Text Position | Select | Top, Bottom, Left, Center, Right |
| Arrow/Circle | Toggle | Add highlight element? |
| Color Vibe | Select | Warm, Cool, High Contrast, Monochrome, Neapolitan |

### Thumbnail-Specific Rules
- Large readable text (max 3 words)
- High contrast
- Face takes 60%+ frame
- No clutter
- Arrow/circle for click-through

---

## Mode 5: Typography Ads

### Sections & Fields

#### A. Typography Core
| Field | Type | Options |
|-------|------|---------|
| Quote / Hook | Textarea | Main text |
| Author / Brand | Text | Optional attribution |
| Font Mood | Select | Bold Impact, Elegant Serif, Playful Script, Minimal Sans, Vintage, Grunge, Neon |

#### B. Layout
| Field | Type | Options |
|-------|------|---------|
| Layout Style | Select | Center Hero, Split Text-Image, Full Text, Text Overlay, Minimal |
| Energy Level | Select | 1-5 scale |
| Background Type | Select | Solid, Gradient, Image, Pattern, Abstract |

#### C. Color & Style
- Color palette presets
- Custom HEX colors
- Texture overlay options

---

## Mode 6: Copy Writing

### Fields
| Field | Type | Options |
|-------|------|---------|
| Product Name | Text | |
| Product Description | Textarea | |
| Target Audience | Text | |
| Platform | Select | Instagram, TikTok, Facebook, LinkedIn, Twitter/X, Website, Email, WhatsApp |
| Tone | Select | Professional, Casual, Urgent, Playful, Luxury, Educational, Inspirational, Friendly |
| Problem Solved | Text | |
| Main Benefit | Text | |
| Unique Selling Point | Text | |
| Call to Action | Text | |
| Hashtags | Text | Comma separated |
| Emotional Trigger | Select | Fear of missing out, Exclusivity, Trust, Curiosity, Social proof, Convenience |

### Output
> Structured copywriting prompt: format per platform (Instagram caption, TikTok script, LinkedIn post, etc.)

---

## Mode 7: Face Card

### Fields
| Field | Type | Options |
|-------|------|---------|
| Sub Type | Select | Personal Brand, Corporate Profile, Creative Artist, Influencer, Speaker, Executive |
| Name | Text | |
| Title/Role | Text | |
| Company | Text | |
| Style Direction | Select | Corporate Clean, Creative Colorful, Luxury Gold, Minimal Monochrome, Nature Fresh, Tech Modern |
| Color Analysis Season | Select | Spring, Summer, Autumn, Winter, Neutral |
| Makeup Style | Select | Natural, Bold, Glam, No Makeup, Editorial |
| Background | Select | Studio White, Urban, Nature, Office, Abstract, Dark |

---

## Mode 8: Menu F&B

### Sections & Fields

#### A. Brand & Business
| Field | Type | Options |
|-------|------|---------|
| Brand Name | Text | |
| Business Type | Select | Cafe, Restaurant, Bakery, Food Truck, Fine Dining, Fast Food, Juice Bar |

#### B. Menu Items (dynamic list)
| Field | Type |
|-------|------|
| Item Name | Text |
| Description | Text |
| Price | Text |
| Category | Select (Makanan, Minuman, Dessert, Special) |
| Highlight | Toggle (featured item) |

#### C. Layout & Visual
| Field | Type | Options |
|-------|------|---------|
| Design Theme | Select | Minimal Menu, Vintage Board, Modern Dark, Fresh Green, Luxury Gold, Playful Colorful |
| Photography Style | Select | Flatlay, Hero Shot, Lifestyle, Minimal |
| Typography | Select | (same as banner) |
| Page Count | Select | 1, 2, 4, 6 |

#### D. Contact & CTA
| Field | Type |
|-------|------|
| Instagram Handle | Text |
| Phone | Text |
| Location | Text |
| Open Hours | Text |
| CTA | Text |

---

## Mode 9: Logo Affiliate (Reseller)

### Fields
| Field | Type | Options |
|-------|------|---------|
| Brand Name | Text | |
| Industry | Select | Fashion, Tech, Food, Beauty, Health, Education, Property, Service |
| Logo Style | Select | Minimal, Mascot, Modern, Classic, Abstract, Typography |
| Color Palette | Select | 12 presets + custom HEX |
| Typography | Select | Font style list |
| Include Tagline | Toggle | |
| Reference Style | Textarea | Optional description |

---

## Mode 10: Try-On Affiliate (Reseller)

### Fields
| Field | Type | Options |
|-------|------|---------|
| Product Name | Text | |
| Product Category | Select | Fashion, Beauty, Accessories, Tech |
| Character Type | Select | Male, Female, Diverse |
| Body Type | Select | Slim, Athletic, Curvy, Plus Size |
| Pose | Select | Standing, Walking, Using product, Close-up |
| Background | Select | Studio, Street, Nature, Home, Office |
| Lifestyle Vibe | Select | Casual, Luxury, Sporty, Professional |

---

## Mode 11: Review Affiliate (Reseller)

### Fields
| Field | Type | Options |
|-------|------|---------|
| Product Name | Text | |
| Product Category | Select | |
| Review Type | Select | Before-After, Problem-Solution, Expectation vs Reality, Comparison |
| Main Benefit | Text | |
| Problem Solved | Text | |
| Pain Point | Text | |
| Rating | Select | 3/5, 4/5, 5/5 |
| Verified Badge | Toggle | |
| Trust Elements | Text | e.g., "500+ sold", "BPOM certified" |

---

## Mode 12: Storyboard Affiliate (Reseller)

### Fields
| Field | Type |
|-------|------|
| Product Name | Text |
| Total Scenes | Select (3-8) |
| Scene 1..N | Textarea (description per scene) |
| Overall Vibe | Select |
| Caption Style | Select |

### Output
> Scene-by-scene breakdown + caption + shot list otomatis.
> Format: Narrated storyboard untuk konten video affiliate marketing.
