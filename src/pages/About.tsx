import { motion } from "framer-motion";
import { Award, Leaf, Target, Microscope } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroLand from "@/assets/hero-land-1.jpg";

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
      <img src={heroLand} alt="Malynn Holdings land" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 container flex h-full items-center">
        <div>
          <span className="mb-3 inline-block rounded-full bg-primary/20 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-primary-foreground">
            About Us
          </span>
          <h1 className="font-display text-4xl font-bold text-primary-foreground md:text-6xl">Our Story</h1>
        </div>
      </div>
    </section>

    {/* Overview */}
    <section className="py-20">
      <div className="container max-w-4xl">
        <SectionHeading tag="Who We Are" title="Malynn Holdings Limited" />
        <div className="prose max-w-none text-muted-foreground space-y-4 text-lg leading-relaxed">
          <p>
            Malynn Holdings Limited is a pioneering land leasing and sales company headquartered in Kitui East, Kenya — specifically in the Mutomo/Voo corridor. We manage <strong className="text-foreground">1,200 acres of expansive, scientifically vetted land</strong> divided into flexible paddocks designed for maximum agricultural return.
          </p>
          <p>
            Our mission is simple yet bold: <em className="text-primary font-semibold">"Sustainable Immense Value."</em> We believe that Kenya's arid and semi-arid lands (ASALs) are not wastelands — they are goldmines waiting to be unlocked with the right science, strategy, and stewardship.
          </p>
          <p>
            From ranching and beekeeping to sorghum farming, hay production, and agroforestry, every paddock at Malynn is engineered for profitability. With 400–800mm annual rainfall, soil pH of 6–7.5, and proven 30% yield boosts through integrated beekeeping, our lands offer drought-resilient returns that traditional farmlands simply cannot match.
          </p>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-muted">
      <div className="container">
        <SectionHeading tag="Our Ethos" title="Built on Science & Sustainability" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Microscope, title: "Scientific Edge", desc: "Every decision backed by soil science, climate data, and KARI-aligned trials." },
            { icon: Leaf, title: "Sustainability", desc: "Agroforestry, carbon credits, and water conservation at the core." },
            { icon: Target, title: "Immense ROI", desc: "40% returns on ranching, 10-15 tons/acre hay — proven numbers." },
            { icon: Award, title: "15+ Years Expertise", desc: "Founder Henry Malonza brings over a decade of arid agro mastery." },
          ].map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-xl bg-card p-6 border border-border shadow-sm text-center">
              <v.icon className="mx-auto mb-4 h-10 w-10 text-primary" />
              <h3 className="font-display text-lg font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Founder */}
    <section className="py-20">
      <div className="container max-w-4xl">
        <SectionHeading tag="Leadership" title="Meet the Founder" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl bg-earth-gradient p-8 md:p-12 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-foreground/20 border-2 border-primary-foreground/30">
            <span className="font-display text-3xl font-bold text-primary-foreground">HM</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-primary-foreground">Henry Malonza</h3>
          <p className="mt-1 text-primary-foreground/70 font-display">Founder & Scientific Director</p>
          <p className="mx-auto mt-6 max-w-2xl text-primary-foreground/80 leading-relaxed">
            With over 15 years of expertise in arid and semi-arid land agriculture, Henry Malonza is a visionary who sees immense value where others see barren land. His scientific approach to dryland farming — combining soil science, drought-resilient crops, and integrated livestock-beekeeping systems — has transformed 1,200 acres into one of Kenya's most promising agricultural investments. Henry's mantra: <em>"The science is in the soil. The wealth is in the vision."</em>
          </p>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default About;
