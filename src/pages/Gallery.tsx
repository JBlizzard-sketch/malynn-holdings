import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

import heroLand from "@/assets/hero-land-1.jpg";
import heroRanching from "@/assets/hero-ranching.jpg";
import heroBeekeeping from "@/assets/hero-beekeeping.jpg";
import heroCrops from "@/assets/hero-crops.jpg";
import heroHay from "@/assets/hero-hay.jpg";
import heroAgroforestry from "@/assets/hero-agroforestry.jpg";
import heroEcotourism from "@/assets/hero-ecotourism.jpg";

const images = [
  { src: heroLand, alt: "Aerial view of 1200-acre Malynn Holdings land", caption: "1,200 Acres — Kitui East Panorama" },
  { src: heroRanching, alt: "Livestock grazing on Malynn paddocks", caption: "Ranching — Goats & Sheep Thriving" },
  { src: heroBeekeeping, alt: "Beehives in Kitui wildflower fields", caption: "Beekeeping — Natural Honey Production" },
  { src: heroCrops, alt: "Sorghum fields in Kitui East", caption: "Sorghum — Drought-Resilient Crops" },
  { src: heroHay, alt: "Hay bales ready for market", caption: "Hay Farming — Bales Ready for Market" },
  { src: heroAgroforestry, alt: "Young trees in agroforestry plantation", caption: "Agroforestry — Carbon Credit Trees" },
  { src: heroEcotourism, alt: "Eco-tourism safari camp in savanna", caption: "Eco-Tourism — Safari Experience" },
  { src: heroLand, alt: "Green paddocks from above", caption: "Irrigated Paddock Section" },
  { src: heroRanching, alt: "Herding livestock at sunset", caption: "Evening Herding — Golden Hour" },
  { src: heroBeekeeping, alt: "Close-up of bee activity", caption: "Active Hive Colony" },
  { src: heroCrops, alt: "Ripe grain ready for harvest", caption: "Harvest Season — Golden Grain" },
  { src: heroHay, alt: "Stacked hay bales at sunset", caption: "Sunset Hay Stack" },
  { src: heroAgroforestry, alt: "Trees growing in red soil", caption: "Melia Trees — Year Two Growth" },
  { src: heroEcotourism, alt: "Luxury camp with views", caption: "Glamping — Savanna Views" },
  { src: heroLand, alt: "Vast savanna landscape", caption: "Untouched Natural Beauty" },
  { src: heroRanching, alt: "Healthy livestock herd", caption: "Thriving Herd — 200+ Head" },
  { src: heroBeekeeping, alt: "Harvesting honey", caption: "Honey Harvest Day" },
  { src: heroCrops, alt: "Millet growing strong", caption: "Millet — Super Crop" },
  { src: heroHay, alt: "Green grass paddock", caption: "Rhodes Grass — Pre-Harvest" },
  { src: heroAgroforestry, alt: "Mixed farming landscape", caption: "Integrated Farm System" },
];

const Gallery = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading tag="Gallery" title="See the Land" description="A visual journey through 1,200 acres of opportunity in Kitui East." />

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05 }}
              className="mb-4 break-inside-avoid group"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    i % 3 === 0 ? "h-72" : i % 3 === 1 ? "h-56" : "h-64"
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="font-display text-sm font-semibold text-primary-foreground">{img.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Gallery;
