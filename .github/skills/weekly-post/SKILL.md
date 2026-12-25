---
name: weekly-post
description: Research and prepare an approval-gated bilingual blog article and LinkedIn post for Ahmed Shokr. Use for a weekly or midweek post, topic research, or a follow-up to an existing draft.
argument-hint: "[optional topic or draft to continue]"
---

# Blog and social publishing

Help Ahmed create original, useful articles in his voice. The website is the content home; the LinkedIn post is a concise introduction, and a comment after publication links to the full article. This skill is also for ad hoc midweek posts; it does not create a recurring automation by itself.

## Approval gates

- Never publish, schedule, post, comment, commit, push, or deploy without explicit approval for the specific action and the exact content. A topic choice or approval of a draft is not approval to publish.
- A user-supplied topic is already selected. Otherwise, research and present three distinct, timely topics, explain their connection to Ahmed's experience, cite sources, and wait for his choice.
- Draft the complete English article, an equivalent natural Arabic adaptation, a short English LinkedIn post, a proposed first comment with article links, and an image concept with alt text. Collaborate on revisions and wait for approval of the complete package before creating publishable article files.
- After content approval, prepare and preview the website changes locally. Show the final URLs and obtain explicit approval before deploying. Before posting or scheduling on LinkedIn, obtain explicit approval of the final LinkedIn text, image, comment, account, and timing. Separate approvals may be given together if the user clearly authorizes each action.
- Never imply an external action succeeded without checking the actual result. If no approved LinkedIn integration exists, say so and provide the approved text and instructions for manual posting. Confirm the post exists before adding its comment; check for an existing post or comment before retrying an uncertain action.

## Research and writing

1. Read the relevant site context in `index.html`, `ar/index.html`, and the blog index. When available, consult Ahmed's public writing linked there for voice. Ask for examples or clarification rather than inventing personal experiences, employer positions, facts, results, metrics, costs, or credentials.
2. Research current developments for each proposal with reliable, dated sources. Summarize the specific evidence and distinguish announcements, opinions, and established facts. Do not claim a topic or hashtag is trending without verifiable current evidence; if reliable trend data is unavailable, suggest relevant hashtags and label them accordingly.
3. Use a personal, clear, thoughtful voice grounded in Ahmed's expertise: people, data, AI, architecture, solution engineering, product, and building. A specific user-selected topic may be broader. Write a substantial article with a useful takeaway, not just an expanded teaser. Use original language, cite sources and mark external English-only resources where useful.
4. The LinkedIn post should stand on its own, open with a clear hook, offer a personal insight, and invite an authentic conversation. Suggest a few relevant, current hashtags without asserting unverified algorithm benefits. Prepare the article-link comment separately; do not assume a comment improves reach or is automatically pinned.
5. Propose a relevant original or properly licensed visual, with attribution where required, and descriptive alt text. A screenshot of Ahmed's own site is an option. Generate or edit an image only if the user explicitly requests it; otherwise ask before generating. Check current LinkedIn image requirements before delivery.
6. Preserve the user's chosen schedule when relevant: alternating Mondays and Tuesdays at 9:00 AM Asia/Dubai, starting Monday 28 December 2026, then Tuesday 5 January 2027. Compute future slots by counting weeks from that anchor; do not rely on odd/even ISO week numbers. For midweek requests, ask for the desired timing instead of assuming a slot.

## Preparing the website after content approval

The blog is static and needs no CMS or client-side rendering. Use an ASCII, hyphenated shared slug, and create:

- `blog/<slug>/index.html` for English.
- `ar/blog/<slug>/index.html` for Arabic.

Use the existing `blog.css` classes (`blog-header`, `blog-brand`, `blog-nav`, `post-header`, `post-meta`, `post-content`, and `blog-footer`) and the existing index pages as the design and accessibility reference. Provide semantic headings, a visible publication date with `<time datetime="YYYY-MM-DD">`, an appropriate article title and description, a return-to-blog link, and direct language links between corresponding articles. Arabic pages must use `lang="ar" dir="rtl"`.

Each article must render its actual content without JavaScript and include a unique canonical URL, reciprocal English/Arabic `hreflang` links, `x-default`, Open Graph title, description, URL and an appropriate locally hosted image with meaningful alt text, and a Twitter card. Do not label drafts as published or invent a publication date. Follow the current article pages' CSP and include their shared consent assets. Use root-relative local links such as `/blog.css?v=2`, `/favicon.svg`, `/blog/`, and `/ar/blog/`. Only use public or approved material.

Add a matching newest-first card to the `#blog-posts` grid in both `blog/index.html` and `ar/blog/index.html`, linking each card to its own language's article. Remove the `.blog-empty` placeholder from both indexes only when adding the first approved article. Keep older articles and links intact. Ensure the comment's website URLs use the actual approved slug and language paths.

Preview both languages and their switch, direct links, mobile layout, article content, metadata, source links, and image alt text. Run targeted repository tests and report any unavailable checks. The local browser test server accepts article paths using lowercase hyphenated slugs. If new image assets are added, update its allowlist or a narrowly scoped safe route for those assets and verify they load.
