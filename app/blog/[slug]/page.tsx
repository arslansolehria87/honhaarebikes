import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleTemplate } from "@/components/ArticleTemplate";
import { BLOG_POSTS } from "@/data/blog-posts";
import { GuideArticle } from "@/data/guides";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}/` },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const guide: GuideArticle = {
    slug: `/blog/${post.slug}`,
    title: post.title,
    urduTitle: post.urduTitle,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    author: "Sargodha Student Team",
    date: post.date,
    readingTime: post.readingTime,
    officialPortalUrl: post.officialPortalUrl,
    officialPortalLabel: post.officialPortalLabel,
    image: post.image,
    overview: post.overview,
    sections: post.sections,
    faqs: post.faqs,
  };

  return <ArticleTemplate guide={guide} />;
}
