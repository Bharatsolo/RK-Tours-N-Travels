import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blogs';

export default function BlogPage() {
    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom section-padding">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="text-accent font-bold uppercase tracking-widest text-sm">Travel Blog</span>
                    <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary-dark mt-2 mb-4">Travel Tips & Guides</h1>
                    <p className="text-slate-600">Expert advice, destination guides, and travel tips to help you plan your perfect Indian holiday.</p>
                    <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                            <article className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow h-full flex flex-col">
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
                                    </div>
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                                        <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                                    </div>
                                    <h2 className="text-lg font-bold text-primary-dark mb-2 group-hover:text-accent transition-colors">{post.title}</h2>
                                    <p className="text-sm text-slate-500 mb-4 flex-grow">{post.excerpt}</p>
                                    <div className="flex items-center gap-1 text-accent font-bold text-sm group-hover:gap-2 transition-all">
                                        Read More <ArrowRight size={16} />
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
