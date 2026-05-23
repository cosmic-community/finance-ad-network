# Finance Ad Network

![App Preview](https://imgix.cosmicjs.com/6e917fa0-5669-11f1-a7c4-d7b9dfbca8c3-autopilot-photo-1642790106117-e829e14a795f-1779514625173.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern Next.js portfolio and content platform for a finance advertising network, powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 📝 Dynamic blog post pages with rich content
- 🏷️ Category-based filtering and pages
- 👤 Author profiles with bio and photos
- 🖼️ Optimized image delivery via imgix
- 📱 Fully responsive design
- ⚡ Built with Next.js 16 App Router
- 🎨 Beautiful TailwindCSS styling
- 🔍 SEO-optimized pages

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a113c9ef2c683f5f2b2db5d&clone_repository=6a113db7f2c683f5f2b2db8d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: We're a finance advertising network built to connect advertisers with the right audiences across loans, insurance, fintech, forex, and investment offers. Our goal is simple: help finance brands reach people who are already interested, without wasting budget on low-quality traffic."

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "Finance ad network". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: We're a finance advertising network built to connect advertisers with the right audiences across loans, insurance, fintech, forex, and investment offers. Our goal is simple: help finance brands reach people who are already interested, without wasting budget on low-quality traffic.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic SDK** - Headless CMS integration
- **Inter Font** - Modern typography

## Getting Started

### Prerequisites

- Bun (or Node.js 18+)
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

Visit `http://localhost:3000` to see your app.

## Cosmic SDK Examples

```typescript
// Fetch all posts with related data
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);

// Fetch a single post by slug
const post = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1);
```

## Cosmic CMS Integration

This app uses three Cosmic object types:
- **Posts** - Blog posts with title, excerpt, content, featured image, tags, author, and category
- **Authors** - Author profiles with name, job title, bio, and photo
- **Categories** - Content categories with name and description

## Deployment Options

Deploy to Vercel or Netlify. Set these environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->