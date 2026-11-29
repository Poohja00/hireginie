import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import type { Post } from "@/lib/supabase";
import { SAMPLE_POSTS } from "@/data/posts";
import PostBody from "@/components/PostBody";

// Rendered on the server so each article sends its own Google title and description.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

type Props = { params: Promise<{ slug: string }> };

// cache: generateMetadata and the page share one database read per request
const getPost = cache(async (slug: string): Promise<Post | null> => {
  const fallback = SAMPLE_POSTS.find((p) => p.slug === slug) ?? null;
  if (!url.startsWith("http") || anon.length < 20) return fallback;
  const { data } = await createClient(url, anon).from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Post) ?? fallback;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Article not found | Hireginie" };
  const title = post.seo_title || `${post.title} | Hireginie`;
  return {
    title,
    description: post.excerpt,
    openGraph: { title, description: post.excerpt, images: post.image_url ? [{ url: post.image_url, alt: post.image_alt || post.title }] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) {
    return (
      <div className="max-w-[760px] mx-auto px-6 py-24">
        <Link href="/blogs" className="text-accent font-semibold">← Back to Blogs</Link>
        <h1 className="text-3xl font-bold mt-6">Article not found</h1>
        <p className="text-muted mt-2">This post may have been removed.</p>
      </div>
    );
  }
  return <PostBody post={post} />;
}
