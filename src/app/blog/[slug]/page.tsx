import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, User } from 'lucide-react';
import { blogPosts } from '@/data/blogs';

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    // Simple markdown-to-HTML converter for headings, bold, lists, tables, blockquotes
    const renderContent = (content: string) => {
        return content.split('\n').map((line, idx) => {
            // Headers
            if (line.startsWith('## ')) {
                return <h2 key={idx} className="text-2xl font-bold font-serif text-primary-dark mt-8 mb-4">{line.replace('## ', '')}</h2>;
            }
            if (line.startsWith('### ')) {
                return <h3 key={idx} className="text-xl font-bold text-primary-dark mt-6 mb-3">{line.replace('### ', '')}</h3>;
            }
            // Blockquote
            if (line.startsWith('> ')) {
                return (
                    <blockquote key={idx} className="border-l-4 border-accent bg-cream pl-4 py-3 my-4 text-slate-700 italic rounded-r-lg">
                        {line.replace('> ', '').replace(/\*\*(.*?)\*\*/g, '$1')}
                    </blockquote>
                );
            }
            // Checkbox list
            if (line.startsWith('- [ ] ')) {
                return <li key={idx} className="flex items-center gap-2 text-slate-600 text-sm mb-1">☐ {line.replace('- [ ] ', '')}</li>;
            }
            // Numbered list
            if (/^\d+\.\s/.test(line)) {
                const content = line.replace(/^\d+\.\s/, '');
                const formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                return <li key={idx} className="text-slate-600 mb-2 ml-4 list-decimal" dangerouslySetInnerHTML={{ __html: formatted }} />;
            }
            // Bullet list
            if (line.startsWith('- ')) {
                const content = line.replace('- ', '');
                const formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                return <li key={idx} className="text-slate-600 mb-1 ml-4 list-disc" dangerouslySetInnerHTML={{ __html: formatted }} />;
            }
            // Table header/separator - skip
            if (line.startsWith('|---') || line.startsWith('| ---')) return null;
            // Table row
            if (line.startsWith('|') && line.endsWith('|')) {
                const cells = line.split('|').filter(c => c.trim());
                const isHeader = idx > 0 && content.split('\n')[idx + 1]?.startsWith('|---');
                if (isHeader) {
                    return (
                        <tr key={idx} className="border-b-2 border-accent/30">
                            {cells.map((cell, ci) => <th key={ci} className="text-left p-2 font-bold text-primary-dark text-sm">{cell.trim().replace(/\*\*(.*?)\*\*/g, '$1')}</th>)}
                        </tr>
                    );
                }
                return (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-cream/50">
                        {cells.map((cell, ci) => <td key={ci} className="p-2 text-slate-600 text-sm">{cell.trim().replace(/\*\*(.*?)\*\*/g, '$1')}</td>)}
                    </tr>
                );
            }
            // Empty line
            if (line.trim() === '') return <div key={idx} className="h-2" />;
            // Regular paragraph
            const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return <p key={idx} className="text-slate-600 leading-relaxed mb-2" dangerouslySetInnerHTML={{ __html: formatted }} />;
        });
    };

    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom max-w-3xl section-padding">
                <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors mb-8">
                    <ArrowLeft size={18} /> Back to Blog
                </Link>

                <article>
                    <div className="relative h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-8">
                        <Image src={post.image} alt={post.title} fill className="object-cover" priority />
                        <div className="absolute top-4 left-4">
                            <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold font-serif text-primary-dark mb-4">{post.title}</h1>

                    <div className="flex items-center gap-4 text-sm text-slate-400 mb-8 pb-6 border-b border-gray-200">
                        <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                        <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
                    </div>

                    <div className="prose prose-slate max-w-none">
                        {renderContent(post.content)}
                    </div>

                    {/* CTA */}
                    <div className="mt-12 bg-primary p-8 rounded-xl text-white text-center">
                        <h3 className="text-2xl font-bold font-serif mb-3">Ready to Plan Your Trip?</h3>
                        <p className="text-white/80 mb-6">Contact RK Tours for the best deals on customized tour packages.</p>
                        <Link href="/contact" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-lg transition-colors">
                            Get a Free Quote
                        </Link>
                    </div>
                </article>
            </div>
        </div>
    );
}
