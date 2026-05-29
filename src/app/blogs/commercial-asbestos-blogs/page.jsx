
import BlogHero          from "../../components/BlogSection/BlogHero";
import BlogDetailContent from "../../components/BlogSection/BlogDetailContent";

export const metadata = {
  title: "Commercial Asbestos Removal | Axel Asbestos Removal Manchester Ltd",
  description:
    "Learn about commercial asbestos removal — safe, efficient solutions for offices, shops, warehouses, and public buildings.",
};

const PARAGRAPHS = [
  "Commercial asbestos removal is the professional and regulated process of identifying and safely removing asbestos-containing materials from commercial properties such as offices, retail units, schools, hospitals, warehouses, and public buildings. Many older commercial premises still contain asbestos in areas like ceiling tiles, wall panels, insulation, pipework, roofing, and fireproofing materials. When disturbed, these materials can release hazardous fibres that pose serious health risks to employees, visitors, and contractors.",
  "The process begins with a detailed asbestos survey and risk assessment to locate asbestos and determine its condition. Qualified specialists then create a controlled removal plan designed to minimise disruption to business operations while maintaining strict safety standards. Containment measures, specialised equipment, and protective clothing are used to prevent fibre release during removal.",
  "All asbestos waste is carefully sealed, transported, and disposed of at licensed facilities in full compliance with health and environmental regulations. Once removal is complete, thorough cleaning and clearance testing may be carried out to ensure the premises are safe for continued use.",
  "Commercial asbestos removal is essential for legal compliance, workplace safety, and risk management. Engaging licensed professionals helps protect your business, people, and reputation while ensuring a safe and compliant working environment.",
];

export default function CommercialBlogPage() {
  return (
    <>
    
        <BlogHero title="Commercial Asbestos Removal" />
        <BlogDetailContent
          title="Commercial Asbestos Removal"
          whatTitle="What is Commercial Asbestos Removal ?"
          paragraphs={PARAGRAPHS}
          image="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f8a29e7c13c403394b89.png"
          backHref="/blogs"
        />
      
    </>
  );
}
