import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogPostsFilter from "@/components/BlogPostsFilter";
import { Tag } from "lucide-react";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main className="bg-[#0A0E1A] min-h-screen">
      <Header />

      <section className="pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/30 text-[#F5A623] text-sm font-medium mb-6">
            <Tag className="w-4 h-4" />
            Blog ve Makaleler
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            BT Dünyasından <span className="text-[#F5A623]">Güncel İçerikler</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Siber güvenlik, altyapı yönetimi, bulut çözümleri ve kurumsal BT süreçleri hakkında uzman görüşleri ve uygulamaya dönük rehberler.
          </p>
        </div>
      </section>

      <BlogPostsFilter posts={posts} />

      <Footer />
    </main>
  );
}
