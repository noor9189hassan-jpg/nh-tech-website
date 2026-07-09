import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPost } from "@/components/blog/blog-post";

const blogPosts = [
  {
    title: "The Future of Web Development in 2025",
    excerpt: "Explore the emerging trends and technologies shaping the future of web development, from AI integration to edge computing.",
    content: `
      <p>The web development landscape is constantly evolving, and 2025 promises to bring even more exciting changes. From AI-powered development tools to edge computing, the future of web development is shaping up to be more efficient, powerful, and accessible than ever before.</p>
      
      <h2>AI Integration in Development</h2>
      <p>Artificial Intelligence is revolutionizing how we build web applications. AI-powered code assistants can now understand context, suggest improvements, and even generate entire components. This doesn't replace developers but rather augments their capabilities, allowing them to focus on higher-level problem-solving and architecture.</p>
      
      <h2>Edge Computing Revolution</h2>
      <p>Edge computing is bringing computation closer to users, reducing latency and improving performance. With platforms like Cloudflare Workers and Vercel Edge Functions, developers can run code at the edge of the network, providing near-instant responses to users worldwide.</p>
      
      <h2>WebAssembly Expansion</h2>
      <p>WebAssembly continues to gain traction, enabling high-performance applications in the browser. From video editing to 3D rendering, WebAssembly is breaking down the barriers of what's possible on the web.</p>
      
      <h2>Conclusion</h2>
      <p>The future of web development is bright, with new technologies emerging that make building fast, accessible, and powerful web applications easier than ever. Staying current with these trends will be crucial for developers looking to remain competitive in the industry.</p>
    `,
    category: "Technology",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    slug: "future-of-web-development-2025",
  },
  {
    title: "Building Scalable Cloud Architecture",
    excerpt: "Learn best practices for designing cloud infrastructure that can grow with your business needs.",
    content: `
      <p>Scalability is no longer optional in today's digital landscape. As businesses grow, their infrastructure must grow with them without compromising performance or reliability.</p>
      
      <h2>Microservices Architecture</h2>
      <p>Breaking down applications into smaller, independent services allows teams to scale components independently. This approach reduces complexity and enables faster deployment cycles.</p>
      
      <h2>Auto-Scaling Strategies</h2>
      <p>Implementing auto-scaling ensures your application can handle traffic spikes while optimizing costs during quiet periods. Understanding your traffic patterns is key to configuring effective scaling policies.</p>
    `,
    category: "Cloud",
    date: "Jan 10, 2025",
    readTime: "8 min read",
    slug: "scalable-cloud-architecture",
  },
];

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: "Not Found | NH Tech",
    };
  }

  return {
    title: `${post.title} | NH Tech Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogPost post={post} />;
}
