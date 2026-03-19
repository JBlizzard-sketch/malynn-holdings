import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

import heroRanching from "@/assets/hero-ranching.jpg";
import heroBeekeeping from "@/assets/hero-beekeeping.jpg";
import heroCrops from "@/assets/hero-crops.jpg";
import heroHay from "@/assets/hero-hay.jpg";
import heroAgroforestry from "@/assets/hero-agroforestry.jpg";
import heroEcotourism from "@/assets/hero-ecotourism.jpg";

const activities = [
  {
    title: "Ranching",
    image: heroRanching,
    subtitle: "Goats, Sheep & Camels — 40% ROI",
    description: "Kitui East's semi-arid terrain is perfectly suited for livestock ranching. With year-round browse vegetation and minimal disease pressure, goat and sheep ranching delivers a proven 40% return on investment. Camels offer even higher resilience with growing market demand for camel milk and meat.",
    stats: [
      { label: "ROI", value: "40%" },
      { label: "Livestock per 50 acres", value: "200+" },
      { label: "Market demand growth", value: "15%/yr" },
    ],
    science: "Soil pH 6–7.5 supports diverse browse species. 400–800mm rainfall ensures perennial vegetation without irrigation costs."
  },
  {
    title: "Beekeeping",
    image: heroBeekeeping,
    subtitle: "50kg Per Hive — Liquid Gold & Pollination Boost",
    description: "Our integrated beekeeping program produces 50kg of premium honey per hive annually while boosting crop pollination yields by 30%. The diverse wildflower ecosystem of Kitui provides year-round nectar flows, making this one of Kenya's best regions for apiculture.",
    stats: [
      { label: "Yield/hive", value: "50kg" },
      { label: "Pollination boost", value: "30%" },
      { label: "Hives per 50 acres", value: "40+" },
    ],
    science: "Natural biodiversity provides 12-month nectar flow. Integrated pest management eliminates chemical contamination."
  },
  {
    title: "Sorghum & Millet",
    image: heroCrops,
    subtitle: "2–4 Tons/Acre — Drought-Resilient Super Crops",
    description: "Sorghum and millet are the champions of arid agriculture. These drought-resilient crops deliver 2–4 tons per acre with minimal input costs. With growing demand for gluten-free grains and animal feed, the market opportunity is immense.",
    stats: [
      { label: "Yield", value: "2-4 tons/acre" },
      { label: "Water needs", value: "400mm" },
      { label: "Market price", value: "KSh 50/kg" },
    ],
    science: "C4 photosynthesis pathway enables superior water-use efficiency. KARI-developed varieties show 30% higher yields."
  },
  {
    title: "Hay Farming",
    image: heroHay,
    subtitle: "10–15 Tons/Acre — Steady Income Guaranteed",
    description: "With consistent demand from pastoralist communities and commercial ranches, hay farming on our paddocks delivers 10–15 tons per acre. Rhodes grass and Brachiaria varieties thrive in Kitui's climate, providing two harvests per rainy season.",
    stats: [
      { label: "Yield", value: "10-15 tons/acre" },
      { label: "Harvests/year", value: "2-3" },
      { label: "Price/bale", value: "KSh 350" },
    ],
    science: "Deep-rooted grass varieties access subsoil moisture. Soil pH ideal for Brachiaria hybrid establishment."
  },
  {
    title: "Agroforestry & Carbon Credits",
    image: heroAgroforestry,
    subtitle: "Plant Trees, Earn Carbon Credits, Build Legacy",
    description: "Combine tree planting with crop production for a triple dividend: timber, carbon credits, and improved soil fertility. Melia, Mukau, and indigenous species thrive in Kitui, each tree sequestering 20-50kg CO₂ annually — turning environmental stewardship into income.",
    stats: [
      { label: "CO₂/tree/year", value: "20-50kg" },
      { label: "Carbon credit value", value: "$5-15/ton" },
      { label: "Trees per acre", value: "100-200" },
    ],
    science: "Nitrogen-fixing species improve soil fertility by 25%. Shade from canopy reduces crop heat stress by 15%."
  },
  {
    title: "Eco-Tourism & Emerging Ventures",
    image: heroEcotourism,
    subtitle: "Safari Camps, Solar Farms, Conservation",
    description: "Beyond agriculture, our land supports eco-tourism safari camps, solar energy installations, wildlife conservation corridors, grain mills, and cooperative ventures. The untapped potential is limitless — each venture adding diversified income streams.",
    stats: [
      { label: "Tourism growth", value: "20%/yr" },
      { label: "Solar potential", value: "6kWh/m²/day" },
      { label: "Conservation value", value: "High" },
    ],
    science: "300+ sunshine days/year. Proximity to Tsavo ecosystem attracts international eco-tourism interest."
  },
];

const Activities = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading
          tag="Land Activities"
          title="Unlock the Potential"
          description="Every acre at Malynn Holdings is engineered for maximum return. Explore the scientifically-backed activities driving immense wealth."
        />

        <div className="space-y-20">
          {activities.map((act, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`flex flex-col gap-8 lg:flex-row lg:items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="lg:w-1/2">
                <img src={act.image} alt={act.title} className="rounded-xl w-full h-72 lg:h-96 object-cover shadow-lg" loading="lazy" />
              </div>
              <div className="lg:w-1/2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary font-display">{act.subtitle}</span>
                <h3 className="mt-2 font-display text-3xl font-bold text-foreground">{act.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{act.description}</p>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  {act.stats.map((s, j) => (
                    <div key={j} className="rounded-lg bg-sage p-3 text-center">
                      <p className="font-display text-xl font-bold text-primary">{s.value}</p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-lg bg-muted p-4 border-l-4 border-primary">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary font-display mb-1">Scientific Edge</p>
                  <p className="text-sm text-muted-foreground">{act.science}</p>
                </div>

                <Link to="/contact" className="mt-6 inline-block">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold">
                    Book Site Visit
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Activities;
