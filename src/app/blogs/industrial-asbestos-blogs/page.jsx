
import BlogHero          from "../../components/BlogSection/BlogHero";
import BlogDetailContent from "../../components/BlogSection/BlogDetailContent";

export const metadata = {
  title: "Industrial Asbestos Removal | Axel Asbestos Removal Manchester Ltd",
  description:
    "Learn about industrial asbestos removal — specialist process for high-risk environments such as factories, plants, and industrial sites.",
};

const PARAGRAPHS = [
  "Industrial asbestos removal is the specialist process of identifying and safely removing asbestos-containing materials from high-risk industrial environments such as factories, power plants, refineries, manufacturing facilities, and processing sites. Asbestos was widely used in industrial settings for insulation, fireproofing, and heat resistance, commonly found in pipe lagging, boilers, machinery insulation, roofing, and structural components. When disturbed, these materials can release dangerous fibres into the air, creating serious health hazards.",
  "The process begins with a comprehensive asbestos survey and risk assessment to identify affected areas and determine the safest removal approach. Licensed and highly trained professionals then implement strict control measures, including enclosed work areas, negative pressure systems, and specialised protective equipment, to prevent fibre spread.",
  "Asbestos materials are carefully removed, sealed, and transported to approved disposal facilities in full compliance with legal and environmental regulations. After removal, thorough decontamination, cleaning, and clearance testing are carried out to confirm the site is safe for continued operations.",
  "Industrial asbestos removal is essential for protecting workers, maintaining regulatory compliance, and minimising operational risk. Professional removal ensures complex industrial sites remain safe, compliant, and fit for long-term use.",
];

export default function IndustrialBlogPage() {
  return (
    <>
     
        <BlogHero title="Industrial Asbestos Removal" />
        <BlogDetailContent
          title="Industrial Asbestos Removal"
          whatTitle="What is Industrial Asbestos removal ?"
          paragraphs={PARAGRAPHS}
          image="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f8c174830367d163e044.png"
          backHref="/blogs"
        />
    
    
    </>
  );
}