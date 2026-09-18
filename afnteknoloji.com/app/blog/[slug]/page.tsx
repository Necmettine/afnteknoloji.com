import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import { notFound } from "next/navigation";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

type PageProps = {
  params: { slug: string } | Promise<{ slug: string }>;
};

function renderContent(content: string) {
  return content
    .trim()
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line, index) => {
      if (line.startsWith("## ")) {
        return (
          <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4">
            {line.replace("## ", "")}
          </h2>
        );
      }

      if (line.startsWith("- ")) {
        return (
          <p key={index} className="text-gray-300 leading-relaxed mb-3">
            - {line.replace("- ", "")}
          </p>
        );
      }

      return (
        <p key={index} className="text-gray-400 leading-relaxed mb-4">
          {line}
        </p>
      );
    });
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const posts = await getAllPosts();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts.filter((item) => item.slug !== slug).slice(0, 3);
  const content = post.content?.trim() || post.excerpt;

  return (
    <main className="bg-[#0A0E1A] text-white min-h-screen">
      <Header />

      <section className="pt-32 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <a href="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#F5A623] transition-colors mb-8 text-sm">
            <ArrowLeft className="w-4 h-4" />
            Bloga Dön
          </a>
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="px-3 py-1 bg-[#F5A623]/10 text-[#F5A623] text-xs rounded-full font-semibold flex items-center gap-1">
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-gray-500 text-xs">
              <Calendar className="w-3 h-3" />
              {post.date}
            </span>
            <span className="flex items-center gap-1 text-gray-500 text-xs">
              <Clock className="w-3 h-3" />
              {post.readTime} okuma
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">{post.title}</h1>
          <p className="text-gray-400 text-lg">{post.excerpt}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 mb-12">
        <div className="h-2 rounded-full bg-gradient-to-r from-[#F5A623] via-[#F5A623]/50 to-transparent" />
      </div>

      <article className="max-w-4xl mx-auto px-4 pb-20">{renderContent(content)}</article>

      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="gradient-border rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-3">Bu konuda destek almak ister misiniz?</h3>
          <p className="text-gray-400 text-sm mb-6">AFN Teknoloji uzmanları kurumunuza özel çözüm sunar.</p>
          <a
            href="/iletisim"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5A623] text-black font-bold rounded-xl hover:bg-[#e6951a] transition-all"
          >
            Bize Ulaşın
          </a>
        </div>
      </section>

      <section className="py-16 bg-[#080C18]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8">Diğer Makaleler</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <a
                key={relatedPost.slug}
                href={`/blog/${relatedPost.slug}`}
                className="gradient-border rounded-2xl p-6 hover:border-[#F5A623]/30 transition-all hover:-translate-y-1 group"
              >
                <span className="px-2 py-1 bg-[#F5A623]/10 text-[#F5A623] text-xs rounded-md font-medium">{relatedPost.category}</span>
                <h3 className="font-bold text-white mt-3 mb-2 group-hover:text-[#F5A623] transition-colors text-sm leading-snug">
                  {relatedPost.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{relatedPost.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
