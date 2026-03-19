import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const posts = [
  { id: 1, title: "Why Kitui East Is Kenya's Next Agro Goldmine", excerpt: "With soil pH 6–7.5 and 400–800mm rain, Kitui East offers scientifically proven advantages for drought-resilient farming that outperform traditional highland agriculture.", category: "Insights", date: "Jan 2025", readTime: "5 min" },
  { id: 2, title: "Ranching in Arid Lands: A 40% ROI Blueprint", excerpt: "Goat and camel ranching in semi-arid Kenya delivers consistent returns. Here's the scientific framework behind our 40% ROI projections for Malynn paddocks.", category: "Ranching", date: "Jan 2025", readTime: "7 min" },
  { id: 3, title: "Beekeeping Meets Science: The 30% Yield Boost", excerpt: "Our integrated apiculture program produces 50kg/hive annually while supercharging crop pollination — a dual-income strategy backed by KARI research.", category: "Beekeeping", date: "Dec 2024", readTime: "6 min" },
  { id: 4, title: "Sorghum: The Billion-Shilling Opportunity", excerpt: "Kenya imports 60% of its sorghum. With 2–4 tons/acre yields on Malynn lands, local farmers are positioned to capture a massive unmet market.", category: "Crops", date: "Dec 2024", readTime: "5 min" },
  { id: 5, title: "Hay Farming: 10 Tons of Guaranteed Income", excerpt: "As Kenya's pastoralist communities grow, hay demand surges. Our Rhodes grass paddocks deliver 10-15 tons/acre with two annual harvests.", category: "Hay", date: "Nov 2024", readTime: "4 min" },
  { id: 6, title: "Carbon Credits: Turning Trees Into Cash", excerpt: "Agroforestry on Malynn land sequesters 20-50kg CO₂ per tree annually. At $5-15/ton, carbon credits offer a new revenue stream alongside timber.", category: "Agroforestry", date: "Nov 2024", readTime: "6 min" },
  { id: 7, title: "Success Story: From 50 Acres to Financial Freedom", excerpt: "Meet James, a Nairobi professional who leased 50 acres for goat ranching. In 18 months, his herd grew 3x and he's now expanding to 100 acres.", category: "Stories", date: "Oct 2024", readTime: "8 min" },
  { id: 8, title: "The Science of Drought Resilience in Kitui", excerpt: "Deep-rooted crops, C4 photosynthesis, and strategic water harvesting — the scientific foundation that makes Malynn lands uniquely productive.", category: "Science", date: "Oct 2024", readTime: "7 min" },
  { id: 9, title: "Eco-Tourism: The Untapped Frontier of Kitui East", excerpt: "With proximity to Tsavo and 300+ sunshine days, Kitui East is primed for safari camps, eco-lodges, and conservation tourism worth billions.", category: "Tourism", date: "Sep 2024", readTime: "5 min" },
  { id: 10, title: "Henry Malonza: The Visionary Behind Malynn Holdings", excerpt: "15+ years in arid agro science. A founder profile on the man turning Kenya's driest counties into its most promising investment destinations.", category: "Profile", date: "Sep 2024", readTime: "6 min" },
];

const Blog = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading tag="Blog" title="Insights & Stories" description="Expert analysis on arid-land agriculture, investment success stories, and the science driving immense returns." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="bg-earth-gradient p-8 flex items-center justify-center">
                <span className="font-display text-5xl font-bold text-primary-foreground/20">{String(post.id).padStart(2, "0")}</span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="rounded-full bg-sage px-3 py-0.5 text-xs font-semibold text-sage-dark font-display">{post.category}</span>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                  <span className="text-xs text-muted-foreground">· {post.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline font-display">Read More →</Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
