import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const posts: Record<string, { title: string; category: string; date: string; readTime: string; content: string[] }> = {
  "1": {
    title: "Why Kitui East Is Kenya's Next Agro Goldmine",
    category: "Insights", date: "January 2025", readTime: "5 min",
    content: [
      "Kitui East is quietly becoming one of Kenya's most compelling agricultural frontiers. While highland farming has dominated the narrative for decades, scientific evidence now points to semi-arid regions like Mutomo/Voo as the next wave of high-return agriculture.",
      "The soil pH in Kitui East ranges from 6.0 to 7.5 — ideal for a wide variety of drought-resilient crops including sorghum, millet, sunflower, and Rhodes grass for hay production. Annual rainfall of 400–800mm, though bimodal and sometimes unpredictable, is more than sufficient for C4 crops that evolved specifically in arid conditions.",
      "Government data confirms that Kitui County sits on vast underground aquifer systems. Water is accessible through borehole drilling at depths of 40–100 metres in most of our paddocks — a critical advantage over many other arid-land investments where water is the limiting factor.",
      "Kenya's food import bill for drought-sensitive crops like sorghum exceeds KSh 2 billion annually. Locally grown alternatives from Kitui East can capture significant market share, with guaranteed offtake agreements from millers and the East Africa Breweries (EABL) sorghum program.",
      "At Malynn Holdings, we've combined scientific land assessment, legal title due diligence, and infrastructure investment (access roads, borehole development) to create a ready-to-lease environment where investors can generate returns from year one. The combination of low land cost (KSh 3,000–5,000/acre/year) and high commodity prices makes the risk-adjusted return exceptional.",
      "The future of Kenyan agriculture is not in the overcrowded, expensive highlands — it's in undervalued semi-arid land managed by science-driven operators. Kitui East is that frontier, and Malynn Holdings has planted the flag.",
    ],
  },
  "2": {
    title: "Ranching in Arid Lands: A 40% ROI Blueprint",
    category: "Ranching", date: "January 2025", readTime: "7 min",
    content: [
      "Ranching in semi-arid Kenya is one of the most misunderstood investment opportunities in the country. Most urban investors assume dryland equals dead land. The reality is precisely the opposite — arid-adapted livestock thrive where others struggle, and at a fraction of the cost.",
      "The economics are compelling: a 100-acre paddock at Malynn Holdings costs KSh 450,000 per year in lease fees. A starting herd of 50 goats (Galla or Boer breeds) purchased at KSh 8,000 each requires KSh 400,000 in capital. Total first-year investment including fencing and water: approximately KSh 1.2 million.",
      "Goats in Kitui East browse on native acacia, commiphora, and grasses — meaning feed cost is near zero. A doe produces 2–3 kids per year. With a target weight of 25–30kg at KSh 400–600/kg live weight, each mature animal yields KSh 12,000–18,000. From 50 breeding does, expect 100–150 kids annually, generating KSh 1.2–2.7 million in gross revenue.",
      "Camel ranching is even more resilient. A camel produces 10–15 litres of milk daily at KSh 150–200/litre (premium pricing in Nairobi specialty markets). A small herd of 20 camels on 150 acres can generate KSh 10–18 million annually in milk revenue alone, with camel prices exceeding KSh 100,000–200,000 at market.",
      "The 40% ROI figure comes from a conservative model: 100 goats on 100 acres, reinvesting 20% of revenue into herd growth, with lease, labor, and veterinary costs factored in. By year three, the herd doubles, compounding returns significantly.",
      "Malynn Holdings provides paddocks with established water points, perimeter fencing options, and direct connections to livestock traders in Nairobi's Dagoretti and Kamukunji markets. The infrastructure dramatically reduces setup friction for new ranchers.",
    ],
  },
  "3": {
    title: "Beekeeping Meets Science: The 30% Yield Boost",
    category: "Beekeeping", date: "December 2024", readTime: "6 min",
    content: [
      "Beekeeping at Malynn Holdings is not a side activity — it is a scientifically integrated component of our entire agricultural model. The data is clear: paddocks with active beehive colonies consistently outperform non-apiary paddocks by 25–35% in crop yields due to enhanced pollination.",
      "The native flora of Kitui East — acacia species, desert rose, wild sage, and seasonal wildflowers — provides a rich, year-round forage base for bees. This is a critical advantage over highland apiaries where monoculture farming limits floral diversity and reduces honey quality.",
      "Our standard Kenyan Top Bar Hives (KTBHs) produce 40–60 kg of raw honey per hive per year. With premium honey fetching KSh 500–800/kg in Nairobi organic markets and food processors, a cluster of 20 hives on a 50-acre paddock generates KSh 400,000–960,000 in annual honey revenue.",
      "Beyond honey, beeswax produces another KSh 50,000–100,000 per season. Propolis, increasingly sought by pharmaceutical companies, adds a premium revenue stream. The total value chain from 20 hives can reach KSh 1.2 million annually with proper management.",
      "The Kenya Agricultural and Livestock Research Organisation (KARI) has documented a 30% average yield increase in sorghum, millet, and sunflower when pollinator colonies are present within 1km of the crop. This means beekeeping on a mixed-use paddock simultaneously generates direct honey income and multiplies crop revenue.",
      "Malynn Holdings partners with the Kenya Honey Council for certification and market access. Leaseholders who opt into the beekeeping program receive hive installation support, quarterly inspections, and introductions to certified buyers.",
    ],
  },
  "4": {
    title: "Sorghum: The Billion-Shilling Opportunity",
    category: "Crops", date: "December 2024", readTime: "5 min",
    content: [
      "Kenya imports over 60% of its sorghum requirement annually — a figure that represents a massive structural opportunity for local producers. East Africa Breweries Limited (EABL) alone requires 30,000 metric tonnes of sorghum per year for its Senator Keg beer program, and routinely struggles to source locally.",
      "Sorghum is the ideal crop for Malynn Holdings' paddocks. It is a C4 plant with exceptional drought tolerance, capable of producing 2–4 tonnes per acre under Kitui East's bimodal rainfall pattern. With minimal irrigation supplementation from boreholes, yields can be pushed to 5–6 tonnes per acre.",
      "At current market prices of KSh 40–60 per kilogram (farm gate), one acre of sorghum yields KSh 80,000–240,000 in gross revenue. On a 100-acre paddock with two growing seasons, the annual revenue potential ranges from KSh 16 million to KSh 48 million — before deducting lease and operational costs.",
      "The market structure is favorable for growers. EABL offers contract farming arrangements with pre-agreed prices, eliminating commodity price risk. The World Food Programme (WFP) purchases drought-resilient crops for emergency food reserves in the region, providing a guaranteed buyer of last resort.",
      "Millet (finger millet and pearl millet) offers similar economics with the added benefit of premium pricing in health food markets. Gluten-free, high-iron millet flour retails at KSh 150–200/kg in Nairobi supermarkets, compared to KSh 60/kg at the farm gate — leaving significant value addition opportunity.",
      "Malynn Holdings is in active discussions with two Nairobi-based milling companies for long-term offtake agreements with paddock lessees. This removes the greatest risk in arid farming: finding a buyer after harvest.",
    ],
  },
  "5": {
    title: "Hay Farming: 10 Tons of Guaranteed Income",
    category: "Hay", date: "November 2024", readTime: "4 min",
    content: [
      "Kenya's livestock sector is experiencing a structural shift. As urbanisation accelerates and land pressure intensifies in traditional grazing areas, commercial ranchers and dairy farmers increasingly rely on purchased hay rather than open grazing. This shift has created a booming hay market with predictable, year-round demand.",
      "Rhodes grass (Chloris gayana) and Buffel grass (Cenchrus ciliaris) thrive in Kitui East's conditions, producing 10–15 tonnes of dry hay per acre per year across two harvests. Established paddocks at Malynn Holdings already carry these productive grass species, significantly reducing the establishment period for new leaseholders.",
      "The economics are straightforward: hay bales sell at KSh 400–700 per 20kg bale. On a 100-acre paddock producing 12 tonnes/acre, the annual output is 1,200 tonnes (60,000 bales), generating KSh 24–42 million in gross revenue. Deducting baling, transport, and lease costs, net margins of 40–55% are typical.",
      "Demand drivers are structural, not cyclical. Kenya's large-scale dairy industry (40+ commercial dairy farms in a 200km radius) requires year-round hay supply. The growing camel milk industry in northern Kenya is an emerging buyer. And drought years — which happen cyclically — create supply crunches that spike hay prices 200–400% above normal levels.",
      "Hay requires less agronomic management than grain crops, making it an ideal 'passive income' activity for absentee investors who use farm managers. Malynn Holdings can connect leaseholders with experienced farm management teams who handle operations for a percentage of revenue.",
    ],
  },
  "6": {
    title: "Carbon Credits: Turning Trees Into Cash",
    category: "Agroforestry", date: "November 2024", readTime: "6 min",
    content: [
      "The global carbon market crossed $2 billion in 2023 and is projected to reach $50 billion by 2030 as corporations scramble to meet net-zero commitments. Agroforestry projects in semi-arid Africa are among the most valuable and additive carbon projects available, because they combine sequestration with community livelihoods and biodiversity restoration.",
      "Malynn Holdings' lands are ideally positioned for verified carbon projects. The baseline carbon stock in degraded semi-arid land is near zero — meaning every tree planted creates additional, verifiable carbon removal. Acacia, Moringa, Baobab, and drought-tolerant fruit trees planted on Kitui East paddocks can sequester 20–50 kg of CO₂ per tree per year.",
      "At current Voluntary Carbon Market prices of $5–15 per tonne CO₂ (with premium projects fetching $25+), a 100-acre paddock with 5,000 trees sequesters approximately 100–250 tonnes of CO₂ annually, generating $500–3,750 per year in carbon revenue — on top of timber, fruit, and companion crop income.",
      "Verified Carbon Standard (VCS) and Gold Standard certification make credits tradeable on international markets. The certification process takes 2–3 years but creates 30-year revenue streams from the same trees. Malynn Holdings is exploring a collective carbon project that would aggregate multiple paddocks into a single large verified project, reducing per-leaseholder certification costs.",
      "Moringa trees planted as windbreaks and alley crops serve triple duty: nitrogen fixation (improving soil), nutritional leaf production (KSh 200–500/kg dried), and carbon sequestration. A 200-acre paddock with Moringa borders can generate KSh 2–5 million in leaf revenue annually while building carbon credit inventory.",
      "This is the future of Malynn Holdings: integrated farming systems where each paddock generates multiple revenue streams — crops, livestock, honey, timber, and carbon. The carbon credit layer turns responsible land management from a cost into a profit centre.",
    ],
  },
  "7": {
    title: "Success Story: From 50 Acres to Financial Freedom",
    category: "Stories", date: "October 2024", readTime: "8 min",
    content: [
      "James K. was a project manager at a Nairobi construction firm when a colleague mentioned Malynn Holdings over lunch in 2022. He had some savings, a SACCO loan facility, and a nagging feeling that his retirement plan was inadequate. Two years later, he's seriously considering leaving his job.",
      "\"I grew up in the village — my grandfather kept goats. I always thought that was a backward life, not something for an educated person in Nairobi. The Malynn team showed me the numbers, and I realised I'd been wrong for 15 years,\" James told us during a visit to his paddock in February 2024.",
      "James leased a 50-acre paddock in 2022 at KSh 5,000/acre per year — a total annual cost of KSh 250,000. He spent another KSh 350,000 on 50 Galla goats, basic fencing, and water tank installation. Total first-year investment: KSh 600,000, partially funded by a SACCO Kilimo loan at 12% per annum.",
      "By month 8, his first kidding season had produced 47 live kids. He sold 30 at market (averaging KSh 14,000 each) and retained 17 to grow the breeding herd. That single sale generated KSh 420,000 — covering his lease fee and most of his loan installment for the year.",
      "Today, James has 127 goats. His 2023 revenue was KSh 1.4 million. He's reinvested KSh 400,000 into 10 beehives (managed by the Malynn apiculture team), which added KSh 280,000 in honey income in their first year. He's negotiating to lease an additional 50 acres adjacent to his current paddock.",
      "\"The Malynn team handles the agronomist visits, connects me with buyers, and gives me monthly reports. I visit quarterly. This is exactly the kind of investment a professional needs — real returns, real assets, managed properly,\" he says. James's story is not unique — it is the template Malynn Holdings was built to replicate at scale.",
    ],
  },
  "8": {
    title: "The Science of Drought Resilience in Kitui",
    category: "Science", date: "October 2024", readTime: "7 min",
    content: [
      "Drought resilience is not magic — it is agronomy. Understanding why certain crops, animals, and systems thrive in Kitui East's semi-arid climate requires a brief tour through plant physiology, hydrology, and ecological systems design.",
      "C4 photosynthesis is the first pillar. Sorghum, millet, Rhodes grass, Buffel grass, and maize are C4 plants — they evolved in hot, dry environments and use a more efficient carbon fixation pathway than C3 plants (wheat, rice, most vegetables). C4 plants lose 3–5x less water per unit of carbon fixed, making them dramatically more productive in dry conditions.",
      "Deep root architecture is the second pillar. Many traditional Kenyan crops have been bred for shallow root development suited to highland soils. Arid-land crops like cowpeas, pigeon peas, and Moringa develop root systems that reach 2–4 metres deep, accessing subsoil moisture months after surface rains have disappeared. This extends the growing season and provides drought insurance.",
      "Strategic water harvesting is the third pillar. Malynn Holdings designs paddock layouts using zai pits, half-moon berms, and contour furrows to capture and concentrate rainfall runoff. A 50-acre paddock with proper water harvesting infrastructure can effectively harvest the rainfall from 80+ acres — dramatically increasing the effective water supply per growing acre.",
      "The underground aquifer system beneath Kitui East — part of the Athi-Sabaki drainage basin — provides borehole water at accessible depths across most of our paddocks. A solar-powered borehole with a 5,000-litre tank costs KSh 400,000–600,000 to install and provides water security for an entire paddock's livestock and supplementary irrigation needs.",
      "Finally, integrated pest management (IPM) in arid systems benefits from lower pest pressure. The reduced humidity, crop diversity, and presence of natural predators in Kitui East's intact bush ecosystem keeps pest damage significantly lower than in intensive highland agriculture — reducing input costs and chemical dependence.",
    ],
  },
  "9": {
    title: "Eco-Tourism: The Untapped Frontier of Kitui East",
    category: "Tourism", date: "September 2024", readTime: "5 min",
    content: [
      "Kitui East sits at the edge of one of Kenya's greatest tourism assets: the Tsavo ecosystem. With Tsavo East National Park's southern boundary within 60km of Mutomo, and the Galana-Kulalu Food Security Project nearby, the region is positioned to capture spill-over tourism from an already-busy corridor.",
      "But the opportunity is not simply to host wildlife drives. The eco-tourism potential in Kitui East is centered on a different, rapidly growing market: authentic agro-tourism, conservation experiences, and wellness retreats that combine rural lifestyle with environmental education.",
      "Foreign tourists — particularly from Europe, North America, and the Gulf — increasingly seek alternatives to standard safari packages. A 'farm stay' experience on a Malynn paddock: watching camels at sunrise, collecting honey from traditional hives, learning sorghum threshing techniques, stargazing in completely dark skies 200km from Nairobi's light pollution — this commands premium pricing.",
      "The economics: a well-designed eco-camp with 8 tented units at $200–400/person/night, running at 50% occupancy, generates $290,000–580,000 annually. Construction costs for a high-quality tented camp are KSh 8–15 million — a 3–5 year payback at conservative occupancy assumptions.",
      "Kitui County Government has identified tourism as a priority sector and offers investor incentives including land access facilitation, security, and access road maintenance. The county's annual cultural festival at Mwingi draws 50,000+ visitors — a ready catchment for agro-tourism marketing.",
      "Malynn Holdings is actively developing a masterplan for an eco-tourism cluster that would combine several paddocks into an integrated destination: working farm, nature trail, cultural village, and accommodation. Serious investors interested in the hospitality angle of our land portfolio are invited to inquire directly.",
    ],
  },
  "10": {
    title: "Henry Malonza: The Visionary Behind Malynn Holdings",
    category: "Profile", date: "September 2024", readTime: "6 min",
    content: [
      "Henry Malonza grew up in Kitui. He watched his parents' smallholder farm struggle through drought after drought — not because the land was bad, but because the approach was wrong. The wrong crops, the wrong timing, the wrong market connections. The land was never the problem.",
      "After completing a BSc in Agricultural Science at the University of Nairobi and spending five years with the Kenya Agricultural Research Institute (KARI) developing drought-tolerant variety trials in Machakos and Kitui, Henry returned to his home county with a different question: what would it look like to do arid-land agriculture right?",
      "The answer became Malynn Holdings Limited. Founded in 2010 with 300 acres of family and purchased land in Mutomo, Henry spent the first five years in pure experimentation — testing varieties, building water infrastructure, mapping underground water, and documenting yields across dozens of crop and livestock combinations.",
      "By 2015, the data was clear enough to invite investors. The first two paddocks were leased to external parties — a Nairobi accountant who started goat ranching, and a government employee who planted sorghum under contract with EABL. Both succeeded. Word spread quietly through Nairobi's professional networks.",
      "Today, Malynn Holdings manages 1,200 acres with 25+ active leaseholders representing ranching, beekeeping, sorghum, hay, and agroforestry interests. Henry personally leads every site visit, walking investors across paddocks with the same soil map he's been refining for 15 years.",
      "\"People ask me if I'm worried about competitors copying the model,\" Henry says. \"I tell them: the land is the competitive advantage. We hold it. We understand it. And we've already done 15 years of trial and error so our leaseholders don't have to. That's Malynn Holdings.\"",
    ],
  },
};

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? posts[id] : undefined;

  if (!post) {
    return (
      <Layout>
        <section className="py-32 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">Article not found</h2>
          <Link to="/blog" className="mt-6 inline-block text-primary hover:underline font-display font-semibold">← Back to Blog</Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline font-display mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="rounded-full bg-sage px-3 py-0.5 text-xs font-semibold text-sage-dark font-display flex items-center gap-1">
                <Tag className="h-3 w-3" /> {post.category}
              </span>
              <span className="text-xs text-muted-foreground">{post.date}</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" /> {post.readTime} read
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold text-foreground leading-tight md:text-4xl mb-10">
              {post.title}
            </h1>

            <div className="prose prose-lg max-w-none">
              {post.content.map((paragraph, i) => (
                <p key={i} className="mb-6 text-foreground/80 leading-relaxed text-base">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <p className="text-sm font-semibold text-foreground font-display mb-4">Ready to invest in Kitui East?</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold">
                    Book a Site Visit
                  </Button>
                </Link>
                <Link to="/lands">
                  <Button variant="outline" className="font-display font-semibold">
                    View Paddocks
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
