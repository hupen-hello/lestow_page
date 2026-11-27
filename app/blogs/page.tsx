import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Blogs | Lestow",
  description: "Notes on websites, apps, and how a clear call to action keeps people moving.",
};

const POST = {
  title: "How to enhance better experience and engagement by CTA",
  excerpt: "Experience and engagement by CTA",
  author: "Lestow",
  date: "Apr 01, 2024",
  image: "/blogs/cta.jpg",
};

export default function BlogsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f3f4f6]">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <article>
                <Image
                  src={POST.image}
                  alt=""
                  width={640}
                  height={400}
                  priority
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="mt-3 text-xs text-zinc-500">
                  By: <span className="font-semibold text-lestow">{POST.author}</span>
                  <span className="mx-1.5">/</span>
                  {POST.date}
                </p>
                <h1 className="mt-1 text-sm font-bold leading-5 text-[#070b12]">{POST.title}</h1>
                <p className="mt-1 text-sm text-zinc-600">{POST.excerpt}</p>
              </article>
            </li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
