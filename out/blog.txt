2:I[7036,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","404","static/chunks/app/blog/page-0c5a072dbef0db9e.js"],"default"]
3:I[2836,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","404","static/chunks/app/blog/page-0c5a072dbef0db9e.js"],"default"]
7:I[9275,[],""]
8:I[1343,[],""]
9:I[4789,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","948","static/chunks/948-579fa48e3de6c668.js","185","static/chunks/app/layout-aadb48d90c4cfdc6.js"],"default"]
a:I[8647,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","948","static/chunks/948-579fa48e3de6c668.js","185","static/chunks/app/layout-aadb48d90c4cfdc6.js"],"default"]
b:I[4260,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","948","static/chunks/948-579fa48e3de6c668.js","185","static/chunks/app/layout-aadb48d90c4cfdc6.js"],"default"]
c:I[5054,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","948","static/chunks/948-579fa48e3de6c668.js","185","static/chunks/app/layout-aadb48d90c4cfdc6.js"],"default"]
d:I[1771,["508","static/chunks/508-1a94b184733fb339.js","138","static/chunks/138-d191b5a6a11b5c46.js","948","static/chunks/948-579fa48e3de6c668.js","185","static/chunks/app/layout-aadb48d90c4cfdc6.js"],"default"]
4:T14c1,
# Designing for Emotion: The Psychology of Premium Digital Experiences

Every design decision you make triggers an emotional response. Whether conscious or not, humans are wired to feel things when they encounter visual stimuli. Great designers don't just make things look good — they engineer feelings.

## The Emotional Design Framework

Don Norman's famous model identifies **three levels of emotional design**:

1. **Visceral** — The immediate "wow" reaction. Color, shape, movement.
2. **Behavioral** — How it feels to use it. Micro-interactions, feedback loops.
3. **Reflective** — The meaning you derive from it. Brand narrative, identity.

Premium products operate on all three levels simultaneously.

## Color Psychology in Practice

Color is the fastest route to an emotional response. Here's how I think about it:

| Color Family | Emotional Association | Use Case |
|-------------|----------------------|----------|
| Deep navy/indigo | Trust, intelligence, depth | SaaS, fintech, portfolio |
| Emerald green | Growth, calm, success | Health, finance, productivity |
| Electric purple | Creativity, luxury, ambition | Creative tools, AI products |
| Warm amber | Energy, optimism, warmth | Consumer apps, food, wellness |
| Pure white/space | Minimalism, clarity, premium | Apple-style flagship products |

The key insight: **contrast creates emotion**. A single accent color against a dark backdrop is more powerful than five colors fighting for attention.

```css
/* The power of a single hero accent */
:root {
  --bg: #080b14;           /* Near-black — creates depth */
  --surface: #0d1117;      /* Card surface — subtle lift */
  --text: #e2e8f0;         /* Soft white — easy to read */
  --accent: #6370f5;       /* Single brand color — everything else serves it */
}
```

## Motion as an Emotional Tool

Animation isn't decoration — it's communication. When done well, it:
- **Builds anticipation** (entrance animations)
- **Provides feedback** (hover states, click responses)
- **Communicates hierarchy** (staggered reveals)
- **Creates delight** (unexpected micro-moments)

The rule I follow: **every animation should have a reason**. If you can't explain why an element moves, it probably shouldn't.

```tsx
// Purposeful animation: stagger reveals hierarchy
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12, // Each child appears 120ms after the previous
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};
```

## Typography as Personality

Your font choices say more about your brand than you think. Consider:

- **Geometric sans-serifs** (Outfit, Circular, Futura) — Modern, clean, purposeful
- **Humanist sans-serifs** (Inter, Gill Sans) — Friendly, approachable, trustworthy  
- **Transitional serifs** (Georgia, Playfair) — Authoritative, editorial, sophisticated
- **Monospace** (Fira Code, Cascadia) — Technical, precise, developer-focused

The most powerful move: **use type scale with intention**. A 96px hero headline against 16px body copy creates a dramatic, magazine-editorial feel that signals premium.

## The Glassmorphism Principle

Glassmorphism (blurred, semi-transparent surfaces) works emotionally because it:
- Creates **depth** without literal 3D
- Hints at **layers of content** beneath
- Feels **contemporary and digital-native**
- Works beautifully with **dark + neon color schemes**

```css
.glass-card {
  background: rgba(13, 17, 23, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  box-shadow: 
    0 4px 16px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
```

## Whitespace as a Luxury Signal

Nothing communicates premium like generous whitespace. Look at any luxury brand's website — they're not afraid of empty space. It signals:
- **Confidence** — we don't need to shout
- **Clarity** — every element matters
- **Exclusivity** — we're selective about what we show

The practical rule: **double the padding you think you need**. Then double it again.

## The Delight Layer

The truly memorable products have small moments of joy that users stumble upon. These "Easter eggs" of experience create:
- **Social sharing** — "Did you see that when you hover the button?"
- **Return visits** — Users come back to experience the feeling again
- **Word of mouth** — Delight is contagious

Ideas for delight:
- Cursor trails or custom cursors
- Particles that react to mouse position
- Confetti on form submission
- Playful loading states
- Easter egg key combinations

## Conclusion: Design as Empathy

At its deepest level, emotional design is an act of empathy. You're asking: *What does this person need to feel in order to trust us, engage with us, and want to return?*

The designers who answer that question most clearly build the products people love. Not just use — **love**.

That's the standard worth designing for.
5:T153d,
# Modern Next.js Patterns Every Developer Should Know

Next.js 14 with the App Router represents a fundamental shift in how we think about React applications. Server Components, Suspense boundaries, and streaming have moved from experimental to production-ready. Here's what every developer should know.

## The Server Component Mental Model

The biggest mindset shift in the App Router is **server-first rendering by default**. Every component in the `app/` directory is a Server Component unless you explicitly opt into the client.

```tsx
// app/blog/page.tsx — Server Component by default
// No "use client" needed. Data fetching happens on the server.

import { getBlogPosts } from "@/lib/blog";

export default async function BlogPage() {
  const posts = await getBlogPosts(); // Direct DB/API call — no loading state needed
  
  return (
    <main>
      {posts.map(post => (
        <PostCard key={post.slug} post={post} />
      ))}
    </main>
  );
}
```

### When to Use Client Components

Add `"use client"` only when you need:
- `useState` or `useReducer`
- `useEffect` / lifecycle side effects
- Browser APIs (`window`, `localStorage`, etc.)
- Event handlers that require interactivity

```tsx
"use client";
// Client component for interactive filter tabs
import { useState } from "react";

export function FilterTabs({ categories }: { categories: string[] }) {
  const [active, setActive] = useState("All");
  return (
    <div className="flex gap-2">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={active === cat ? "bg-brand-600" : "bg-white/5"}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
```

## Parallel Data Fetching

One of the biggest performance wins in the App Router is parallel data fetching without a waterfall:

```tsx
// ❌ Sequential waterfall — slow
async function ProfilePage({ id }: { id: string }) {
  const user = await getUser(id);       // waits for this
  const posts = await getPosts(id);     // then this
  const stats = await getStats(id);     // then this
}

// ✅ Parallel — all 3 fire at once
async function ProfilePage({ id }: { id: string }) {
  const [user, posts, stats] = await Promise.all([
    getUser(id),
    getPosts(id),
    getStats(id),
  ]);
}
```

## Streaming with Suspense

Streaming lets you progressively render your UI, sending HTML to the browser as it becomes ready:

```tsx
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* This renders immediately */}
      <QuickStats />
      
      {/* This streams in after the slow query resolves */}
      <Suspense fallback={<RecentOrdersSkeleton />}>
        <RecentOrders />
      </Suspense>
    </div>
  );
}
```

## Route Groups and Layouts

Route groups `(folder)` let you share layouts without affecting URL segments:

```
app/
├── (marketing)/
│   ├── layout.tsx        ← Marketing layout (Navbar + Footer)
│   ├── page.tsx          ← /
│   ├── about/page.tsx    ← /about
│   └── blog/page.tsx     ← /blog
├── (dashboard)/
│   ├── layout.tsx        ← Dashboard layout (Sidebar)
│   └── dashboard/        ← /dashboard
└── api/
    └── ...
```

## Optimistic Updates with `useOptimistic`

The new `useOptimistic` hook (React 19 / Next.js 14) makes optimistic UI trivial:

```tsx
"use client";
import { useOptimistic } from "react";
import { likePost } from "@/app/actions";

export function LikeButton({ post }: { post: Post }) {
  const [optimisticPost, addOptimisticLike] = useOptimistic(
    post,
    (state, _action) => ({ ...state, likes: state.likes + 1 })
  );

  async function handleLike() {
    addOptimisticLike(null);   // Update UI immediately
    await likePost(post.id);   // Sync with server
  }

  return (
    <button onClick={handleLike}>
      ❤️ {optimisticPost.likes}
    </button>
  );
}
```

## Type-Safe Route Handlers

```tsx
// app/api/posts/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const CreatePostSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  tags: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = CreatePostSchema.safeParse(body);
  
  if (!result.success) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const post = await createPost(result.data);
  return NextResponse.json(post, { status: 201 });
}
```

## Performance Checklist

- [ ] Use `next/image` for all images (automatic WebP conversion, lazy loading)
- [ ] Use `next/font` for Google Fonts (zero layout shift)
- [ ] Keep Client Component tree as shallow as possible
- [ ] Add Suspense boundaries around slow data
- [ ] Use `generateStaticParams` for dynamic routes that can be pre-rendered
- [ ] Set appropriate `revalidate` values for ISR

Next.js 14 rewards developers who understand the server/client boundary. The more you lean into Server Components for data-heavy work, the faster and more scalable your apps become.
6:T1199,
# Getting Started with Prompt Engineering

Prompt engineering is quickly becoming one of the most valuable skills in the modern tech stack. Whether you're building AI-powered products or just trying to get more out of ChatGPT, mastering prompts can dramatically change your results.

## What Is Prompt Engineering?

At its core, **prompt engineering** is the practice of crafting inputs to AI language models in a way that reliably produces the outputs you need. Think of it as writing a very precise specification — the better your prompt, the more predictable and useful the output.

```python
# Bad prompt
response = gpt("Write code for a login form")

# Better prompt
response = gpt("""
You are a senior React developer who follows best practices.
Write a production-ready login form component using:
- React Hook Form for validation
- Tailwind CSS for styling  
- TypeScript with proper type definitions
- Accessible HTML (ARIA labels, proper tab order)
Include error states and a loading spinner on submit.
""")
```

## Core Principles

### 1. Be Specific and Direct

Vague prompts produce vague outputs. The more context you provide, the better the model can calibrate its response.

| Vague | Specific |
|-------|---------|
| "Explain React" | "Explain React hooks to a developer who knows JavaScript but has never used React" |
| "Fix this bug" | "Fix this TypeScript error: 'Property X does not exist on type Y'. The component renders a list of users." |

### 2. Use Role-Based Priming

Starting your prompt with a role dramatically improves output quality:

```
You are a senior UI/UX designer with 10 years of experience in SaaS products.
Your task is to critque the following design and suggest 3 specific improvements...
```

### 3. Chain of Thought (CoT) Prompting

For complex reasoning tasks, instruct the model to think step-by-step:

```
Think through this problem step by step before providing your final answer.
Do not skip any reasoning steps.
```

### 4. Few-Shot Examples

Provide 2–3 examples of the input/output format you want:

```
Convert the following natural language to a SQL query.

Example 1:
Input: "Get all users who signed up in January 2024"
Output: SELECT * FROM users WHERE created_at >= '2024-01-01' AND created_at < '2024-02-01';

Example 2:
Input: "Find the top 5 most expensive products"
Output: SELECT * FROM products ORDER BY price DESC LIMIT 5;

Now convert: "Find all orders from users in Nigeria that are still pending"
```

## Advanced Techniques

### Constitutional AI Prompting

Define constraints upfront to guard against unwanted outputs:

```
Rules you MUST follow:
1. Never include placeholder content like "Lorem ipsum"
2. All code must have TypeScript types
3. Never use `any` as a type
4. Include error handling for all async operations
```

### The RICE Framework for Prompt Writing

- **R**ole — Who is the AI?
- **I**nstructions — What should it do?
- **C**ontext — What's the background?
- **E**xpectations — What does the output look like?

## Common Mistakes to Avoid

1. **Asking multiple unrelated things in one prompt** — break them into separate prompts
2. **Being too abstract** — "make it better" is not actionable
3. **Ignoring output format** — always specify JSON, markdown, bullet points, etc.
4. **Not iterating** — treat prompt writing like code: test, refine, repeat

## Practical Workflow

Here's the prompt engineering loop I use for every AI feature I build:

1. **Draft** a basic prompt
2. **Test** with 5–10 diverse inputs
3. **Identify** failure modes and edge cases
4. **Add constraints** to fix failures
5. **Version** your prompts like code
6. **Evaluate** outputs systematically

## Tools of the Trade

- [**Anthropic Console**](https://console.anthropic.com) — Excellent for prompt testing and iteration
- **OpenAI Playground** — Great for side-by-side model comparisons
- **LangChain** — For building production prompt pipelines
- **PromptLayer** — For logging and versioning prompts in production

## Closing Thoughts

Prompt engineering is part craft, part science. The models are incredibly powerful, but they need clear direction. As someone who builds with AI daily, I've found that investing time in your prompts pays dividends — either in better AI features you ship or in your personal productivity.

Start simple. Get specific. Iterate relentlessly.
0:["WWY-6HRdJbbuHoyGfk4XC",[[["",{"children":["blog",{"children":["__PAGE__",{}]}]},"$undefined","$undefined",true],["",{"children":["blog",{"children":["__PAGE__",{},[["$L1",[["$","$L2",null,{"eyebrow":"Writing","title":"Thoughts & insights","description":"Deep dives into web development, design craft, AI prompting, and everything in between."}],["$","$L3",null,{"posts":[{"slug":"designing-for-emotion","title":"Designing for Emotion: The Psychology of Premium Digital Experiences","excerpt":"Great design isn't just about how things look — it's about how they make people feel. Here's how to engineer emotional responses through visual design.","date":"2025-01-10","category":"UI/UX","tags":["Design","UI/UX","Psychology","Branding","User Experience"],"readingTime":"10 min read","featured":false,"content":"$4"},{"slug":"modern-nextjs-patterns","title":"Modern Next.js Patterns Every Developer Should Know","excerpt":"Dive deep into the App Router, Server Components, and streaming patterns that define the cutting edge of Next.js 14 development.","date":"2024-12-01","category":"Web Dev","tags":["Next.js","React","TypeScript","App Router","Performance"],"readingTime":"12 min read","featured":true,"content":"$5"},{"slug":"getting-started-with-prompt-engineering","title":"Getting Started with Prompt Engineering","excerpt":"Unlock the full power of large language models by mastering the art of writing precise, structured prompts that consistently deliver great results.","date":"2024-11-15","category":"AI & Prompting","tags":["AI","Prompt Engineering","GPT","LLMs","Productivity"],"readingTime":"8 min read","featured":true,"content":"$6"}],"categories":["All","UI/UX","Web Dev","AI & Prompting"]}]]],null],null]},["$","$L7",null,{"parallelRouterKey":"children","segmentPath":["children","blog","children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L8",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","notFoundStyles":"$undefined","styles":null}],null]},[["$","html",null,{"lang":"en","className":"dark","suppressHydrationWarning":true,"children":["$","body",null,{"className":"bg-surface-900 text-slate-200 font-sans antialiased","children":[["$","$L9",null,{}],["$","$La",null,{}],["$","$Lb",null,{}],["$","div",null,{"className":"noise-bg fixed inset-0 pointer-events-none z-0 opacity-30"}],["$","div",null,{"className":"relative z-10 flex flex-col min-h-screen","children":[["$","$Lc",null,{}],["$","main",null,{"className":"flex-1","children":["$","$L7",null,{"parallelRouterKey":"children","segmentPath":["children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L8",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":[["$","title",null,{"children":"404: This page could not be found."}],["$","div",null,{"style":{"fontFamily":"system-ui,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif,\"Apple Color Emoji\",\"Segoe UI Emoji\"","height":"100vh","textAlign":"center","display":"flex","flexDirection":"column","alignItems":"center","justifyContent":"center"},"children":["$","div",null,{"children":[["$","style",null,{"dangerouslySetInnerHTML":{"__html":"body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}"}}],["$","h1",null,{"className":"next-error-h1","style":{"display":"inline-block","margin":"0 20px 0 0","padding":"0 23px 0 0","fontSize":24,"fontWeight":500,"verticalAlign":"top","lineHeight":"49px"},"children":"404"}],["$","div",null,{"style":{"display":"inline-block"},"children":["$","h2",null,{"style":{"fontSize":14,"fontWeight":400,"lineHeight":"49px","margin":0},"children":"This page could not be found."}]}]]}]}]],"notFoundStyles":[],"styles":null}]}],["$","$Ld",null,{}]]}]]}]}],null],null],[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/css/59fe1b9b44b100a5.css","precedence":"next","crossOrigin":"$undefined"}]],"$Le"]]]]
e:[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}],["$","meta","1",{"charSet":"utf-8"}],["$","title","2",{"children":"Blog | The Prosy"}],["$","meta","3",{"name":"description","content":"Thoughts on web development, UI/UX design, prompt engineering, and building exceptional digital products."}],["$","meta","4",{"name":"author","content":"The Prosy"}],["$","meta","5",{"name":"keywords","content":"Web Developer,Product Designer,UI/UX Designer,Prompt Engineer,Next.js,React,TypeScript,Framer Motion,Portfolio"}],["$","meta","6",{"name":"creator","content":"The Prosy"}],["$","meta","7",{"name":"robots","content":"index, follow"}],["$","meta","8",{"name":"googlebot","content":"index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"}],["$","meta","9",{"property":"og:title","content":"The Prosy – Web Developer & Product Designer"}],["$","meta","10",{"property":"og:description","content":"Crafting experiences that blend design, code, and intelligence."}],["$","meta","11",{"property":"og:url","content":"https://theprosy.dev"}],["$","meta","12",{"property":"og:site_name","content":"The Prosy Portfolio"}],["$","meta","13",{"property":"og:locale","content":"en_US"}],["$","meta","14",{"property":"og:type","content":"website"}],["$","meta","15",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","16",{"name":"twitter:creator","content":"@theprosy"}],["$","meta","17",{"name":"twitter:title","content":"The Prosy – Web Developer & Product Designer"}],["$","meta","18",{"name":"twitter:description","content":"Crafting experiences that blend design, code, and intelligence."}]]
1:null
