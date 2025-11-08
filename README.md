# Chalk Notes - Svelte

*A fork of [Dagmawi Babi's](https://www.dagmawi.dev/) [BareBlogs](https://github.com/dagmawibabi/BareBlogs)  with enhanced Notion integration*

Chalk Notes is one of the quickest and most streamlined ways to configure and deploy your blog site. After the initial setup and deployment, everything else is automated - you can write your blogs directly in Notion or as markdown files, and the categorizing, sorting by date, rendering and styling is all handled for you.

## Features

- 📝 **Dual Content Sources**: Write blogs in Notion or traditional markdown files
- 🔄 **Notion Sync**: Sync published blogs from your Notion database
- 🎨 **Clean, Responsive Design**: Beautiful blog layout with dark/light mode
- 🏷️ **Smart Categorization**: Automatic categorization and tagging
- ⚡ **Fast Performance**: Built with SvelteKit for optimal speed
- 📱 **Mobile Friendly**: Responsive design that works on all devices

## Quick Start

1. Fork this repository and clone it to your machine
2. Open the project in your favorite IDE or text editor
3. Install dependencies: `pnpm install`
4. Start the development server: `pnpm run dev`
5. Open the link in your browser to see the default setup

## Configuration

### Personal Settings

1. Navigate to `src/lib/config.json` and update it with your personal information:

```json
{
  "name": "Your Blog Name",
  "subtitle": "Your blog subtitle",
  "description": "A brief description of your blog",
  "newBlogThreshold": 10,
  "telegram": "https://www.t.me/yourusername",
  "linkedin": "https://www.linkedin.com/in/yourusername",
  "instagram": "https://www.instagram.com/yourusername",
  "twitter": "https://www.x.com/yourusername",
  "github": "https://www.github.com/yourusername",
  "email": "your@email.com"
}
```

The `newBlogThreshold` represents the maximum number of days to consider a blog post as "new". Posts within this timeframe will display a "NEW" tag with emerald highlighting.

### Logo Customization

2. Replace the default logos in `src/lib/assets/logo/`:
   - `Logo.png` - Your light mode logo
   - `LogoWhite.png` - Your dark mode logo

## Content Management

You have two options for managing your blog content:

### Option 1: Notion Integration (Recommended)

1. **Set up Notion Database**: 
   - **Easy way**: Fork our [ready-made template](https://www.notion.so/chalknotes/2a5732a303f28169aa63caa5d406b1b2?v=2a5732a303f281588091000cd0bf665f) 
   - **Manual way**: Create a database with these properties:
     - `Title` (Title)
     - `Status` (Select: Draft, Published)
     - `Date` (Date)
     - `Category` (Multi-select)
     - `Description` (Text)

2. **Configure Environment**: Copy `.env.example` to `.env` and fill in your details:
   ```env
   NOTION_API_KEY=your_notion_integration_token
   NOTION_DATABASE_URL=your_notion_database_url
   ```

3. **Create Notion Integration**:
   - Go to [Notion Integrations](https://www.notion.so/my-integrations)
   - Create a new integration and copy the token
   - Share your database with the integration

4. **Sync Content**: Run `pnpm run sync-notion` to pull published blogs from Notion

### Option 2: Manual Markdown Files

If you prefer writing directly in markdown files:

**File Structure:**
```
Chalk Notes
├── static
│   └── blogs 
│       └── my-first-blog.md
│       └── my-second-blog.md
│   └── blog-images 
│       └── MyFirstBlog
│           └── header.png
│           └── image.jpg
```

1. Create a new markdown file in `static/blogs/` (use hyphens instead of spaces)
2. Add frontmatter at the top:

```yaml
---
title: My First Blog Post
date: 2025-11-01
category: "Journal"
description: A brief description of your post
---
```

3. Write your content below the frontmatter using standard Markdown syntax
4. Add images to `static/blog-images/YourBlogFolder/` and reference them:
   ```markdown
   ![Image Description](/blog-images/YourBlogFolder/image.png)
   ```

## Deployment

Deploy your blog to [Vercel](https://vercel.com) for free hosting:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard (if using Notion)
4. Deploy!

## Markdown Syntax Reference

| Element | Syntax |
|---------|--------|
| **Images** | `![Alt text](/blog-images/folder/image.png)` |
| **Links** | `[Link text](https://example.com)` |
| **Code Blocks** | ` ```javascript`<br>`code here`<br>` ``` ` |
| **Headings** | `# H1`, `## H2`, `### H3` |
| **Blockquotes** | `> Quote text` |
| **Lists** | `- Item` or `1. Item` |

## Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run sync-notion` - Sync blogs from Notion
- `pnpm run preview` - Preview production build

## Contributing

This project is a fork of [BareBlogs](https://github.com/dagmawibabi/BareBlogs). Contributions are welcome!

---

**Happy blogging with Chalk Notes! 📝**
