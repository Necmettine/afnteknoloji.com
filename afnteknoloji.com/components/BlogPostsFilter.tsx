"use client";

/**
 * Blog listesi: kategori çipleri + arama kutusu + kart ızgarası.
 * Sunucudan gelen tüm yazıları alır, filtrelemeyi tarayıcıda yapar.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

export default function BlogPostsFilter({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<string>("Tümü");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const set = new Set(posts.map((p) => p.category).filter(Boolean));
    return ["Tümü", ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return posts.filter((p) => {
      if (category !== "Tümü" && p.category !== category) return false;
      if (q.length === 0) return true;
      return (
        p.title.toLocaleLowerCase("tr-TR").includes(q) ||
        p.excerpt.toLocaleLowerCase("tr-TR").includes(q)
      );
    });
  }, [posts, category, query]);

  return (
    <section className="pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10">
          <div className="flex flex-wrap gap-2 flex-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  category === c
                    ? "bg-[#F5A623] border-[#F5A623] text-black"
                    : "bg-white/5 border-white/10 text-gray-300 hover:border-[#F5A623]/50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative md:w-64">
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Yazılarda ara..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#F5A623]/60"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 py-16">
            Aramanızla eşleşen yazı bulunamadı.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#F5A623]/50 hover:bg-white/[0.07] transition-colors"
              >
                <span className="inline-block self-start px-3 py-1 rounded-full bg-[#F5A623]/10 text-[#F5A623] text-xs font-medium mb-4">
                  {post.category}
                </span>
                <h2 className="text-lg font-bold text-white leading-snug mb-3 group-hover:text-[#F5A623] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
                  {post.excerpt.length > 140 ? post.excerpt.slice(0, 140) + "…" : post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
