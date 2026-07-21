import React, { useState } from "react";
import { BookOpen, Search, User, Calendar, Tag, ArrowRight, MessageSquare, Check } from "lucide-react";

interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
}

const SAMPLE_POSTS: Post[] = [
  {
    id: "post1",
    title: "The Ultimate Local SEO Roadmap for Lucknow Startups & Clinics",
    excerpt: "Discover how to optimize Google Business Profile, configure local schemas, and rank page 1 in Hazratganj & Aliganj directories.",
    category: "SEO & Growth",
    author: "Shivam Bhartiya (Director)",
    date: "July 12, 2026",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=500&q=80",
    tags: ["Local SEO", "Lucknow", "Google Business Profile"],
    content: `Local search is the single most important source of patient and home buyer leads for Lucknow businesses. When potential clients search for 'best pediatric clinic near me' or 'builders in Gomti Nagar', Google displays the 'Local 3-Pack' map listing first.

To claim these premium positions:
1. Complete Your GMB Citation Profile: Ensure your name, address (with PIN code), and direct calling hotline are matching across all directory listings exactly.
2. Embed Geographic Coordinates: Embed JSON-LD LocalBusiness schema scripts into your corporate homepage footer. Include Latitude and Longitude variables for precise office coordinate mapping.
3. Cultivate Direct Reviews: Standardize QR links for clinic checkout counters so happy patients leave direct text feedbacks.
4. Target Local Keywords: Write localized service pages mentioning major Lucknow landmarks like Kapoorthala, Wave Mall, or Janeshwar Mishra Park to boost surrounding keyword indexing.`
  },
  {
    id: "post2",
    title: "Why Core Web Vitals & 1.2s Speed Indices Crucially Affect E-commerce Sales",
    excerpt: "Slow checkout speeds bleed up to 40% of prospective sales. Learn how custom Shopify Liquid & React code keeps bounce rates zero.",
    category: "Performance Tuning",
    author: "Technical Lead, Aliganj Center",
    date: "June 28, 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80",
    tags: ["Core Web Vitals", "Speed Tuning", "Shopify"],
    content: `In online retail, every millisecond counts. Industry studies show that mobile storefront load delays of over 2 seconds increase shopping cart bounce rates by up to 50%.

At RS Webify, our performance optimization protocol focuses on three main variables:
1. Largest Contentful Paint (LCP): Ensure the main banner hero image displays inside the first 1.5 seconds. We use modern WebP file formats and preloaded headers.
2. Cumulative Layout Shift (CLS): Standardize strict size bounds on responsive images so menus and buttons don't jump around during page loads.
3. First Input Delay (FID): Delay heavy marketing pixels or tracking scripts until the user has successfully interacted with the primary menu buttons.`
  },
  {
    id: "post3",
    title: "Custom React.js vs WordPress Elementor: Choosing Your Web Stack",
    excerpt: "An objective comparison of performance, long-term costs, security, and editing flexibilities for corporate builders.",
    category: "Web Development",
    author: "Senior Developer",
    date: "May 19, 2026",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=500&q=80",
    tags: ["React.js", "WordPress", "Web Stack"],
    content: `When commissioning a corporate project, choosing the right framework is crucial. Let's compare standard custom React.js against standard WordPress:

WordPress (Elementor):
- Best for: Fast startups wanting immediate, simple text-editing dashboards.
- Downsides: Accumulates heavy database bloat, plugin security vulnerabilities, and slower PageSpeed indices.

Custom React (Vite / Express):
- Best for: Luxury builders, multi-clinic portals, or custom financial databases wanting ultimate speed and security.
- Advantages: Zero bloated codes, bulletproof security layers, instant 99/100 Core Web Vitals scores, and infinite scalability options.`
  },
  {
    id: "post4",
    title: "The Role of Structured FAQ & Schema Markups in Search Inquiries",
    excerpt: "How structured code snippets display immediate diagnostic answers in Google search grids, boosting organic clicks.",
    category: "SEO & Growth",
    author: "SEO Consultant",
    date: "April 08, 2026",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80",
    tags: ["Schema Markup", "Structured Data", "FAQs"],
    content: `Structured data or Schema markups allow search engines to understand your web content programmatically. When configured correctly, Google displays FAQ dropdowns or star rating badges directly underneath your listing.

This increases organic Click-Through-Rates (CTR) by up to 30%:
1. FAQ Schema: Enables answers regarding service fees or clinical consultations to render in search results.
2. Product Schema: Renders pricing sheets and stock availability directly on search feeds.
3. Review Schema: Integrates star indicators from local Lucknow clients to build immediate authority.`
  }
];

const CATEGORIES = ["All", "SEO & Growth", "Performance Tuning", "Web Development"];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [activePost, setActivePost] = useState<Post | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const filteredPosts = SAMPLE_POSTS.filter(post => {
    const matchQuery = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchCat = selectedCat === "All" || post.category === selectedCat;
    return matchQuery && matchCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600">The RS Webify Newsletter</span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Technical Insights & SEO Blog</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          Stay ahead with practical guides on local Lucknow maps SEO campaigns, core speed benchmarks, and modern React architectures.
        </p>
      </div>

      {/* Search & Category Filter Area */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        {/* Category Buttons */}
        <div className="flex gap-2 flex-wrap justify-center">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCat === cat
                  ? "bg-blue-600 text-white shadow"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search keywords, stack..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-800 placeholder:text-slate-400"
          />
          <Search size={14} className="absolute left-3 top-3 text-slate-400" />
        </div>
      </div>

      {/* Grid displays */}
      {filteredPosts.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-100 rounded-2xl text-slate-400">
          <BookOpen size={32} className="mx-auto text-slate-300 mb-2" />
          <p className="text-xs font-bold">No blog posts found matching your search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map(post => (
            <article
              key={post.id}
              className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group h-full justify-between"
            >
              <div className="space-y-4">
                {/* Header Image */}
                <div className="h-48 bg-slate-50 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex gap-4 text-[10px] text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  </div>

                  <h3 className="font-extrabold text-sm text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-50 flex items-center justify-between">
                <div className="flex gap-1">
                  {post.tags.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                      #{t.replace(" ", "")}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActivePost(post)}
                  className="text-xs font-black text-blue-600 hover:underline flex items-center gap-0.5"
                >
                  Read Post <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Newsletter signup card */}
      <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <h4 className="font-extrabold text-sm text-slate-900">Get Lucknow SEO Insights straight to your inbox!</h4>
          <p className="text-xs text-slate-500">
            Subscribe to our weekly technology summaries. No spam, only hand-drafted engineering advice.
          </p>
        </div>

        {subscribed ? (
          <div className="p-3 bg-green-50 border border-green-100 text-green-700 font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0">
            <Check size={14} /> Registered successfully! Welcome.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex gap-1.5 bg-white border border-slate-200 p-1.5 rounded-xl w-full md:w-96">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your professional email"
              className="flex-1 bg-transparent px-3 py-1.5 text-xs text-slate-800 focus:outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-lg transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        )}
      </section>

      {/* Reader Modal overlay */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-2xl overflow-hidden relative">
            <div className="bg-gradient-to-r from-blue-900 to-indigo-950 px-6 py-5 text-white flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-blue-300">{activePost.category}</span>
                <h4 className="font-extrabold text-sm md:text-base mt-0.5">{activePost.title}</h4>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="p-1.5 bg-slate-800/40 hover:bg-slate-800/80 text-slate-300 hover:text-white rounded-lg transition-colors text-xs font-bold"
              >
                Close
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-4 max-h-[70vh] overflow-y-auto text-xs leading-relaxed text-slate-600">
              <div className="flex gap-4 text-[10px] text-slate-400 border-b border-slate-50 pb-3">
                <span>By {activePost.author}</span>
                <span>Date: {activePost.date}</span>
              </div>

              {/* Cover photo */}
              <div className="h-48 bg-slate-100 rounded-xl overflow-hidden relative">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="whitespace-pre-line leading-relaxed leading-snug pt-2">
                {activePost.content}
              </div>

              <div className="border-t border-slate-100 pt-4 flex gap-2.5 items-start bg-slate-50 p-3.5 rounded-xl italic">
                <MessageSquare className="text-blue-500 shrink-0 mt-0.5" size={16} />
                <div>
                  <p className="text-[11px] text-slate-600">
                    Need professional implementation for your own website? Schedule a free consultation with our Hazratganj / Aliganj developers today.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
