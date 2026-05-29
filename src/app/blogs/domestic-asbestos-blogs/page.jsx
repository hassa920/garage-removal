
import BlogHero          from "../../components/BlogSection/BlogHero";
import BlogDetailContent from "../../components/BlogSection/BlogDetailContent";

export const metadata = {
  title: "Domestic Asbestos Removal | Axel Asbestos Removal Manchester Ltd",
  description:
    "Learn about domestic asbestos removal — safe, regulated identification and removal of asbestos-containing materials from residential properties.",
};

const PARAGRAPHS = [
  "Domestic asbestos removal is the safe and regulated process of identifying, handling, and removing asbestos-containing materials from residential properties. Asbestos was commonly used in homes built before the year 2000, particularly in roofing sheets, insulation, ceiling boards, floor tiles, pipe lagging, and garage roofs. When these materials are damaged or disturbed, they can release harmful fibres into the air, posing serious health risks if inhaled.",
  "The domestic asbestos removal process begins with a professional inspection and risk assessment to confirm the presence and condition of asbestos. Once identified, trained and licensed specialists follow strict safety procedures to contain the affected area, prevent fibre spread, and remove the material safely. This includes using protective equipment, controlled removal techniques, and approved waste handling methods.",
  "All removed asbestos is securely packaged, transported, and disposed of at licensed facilities in accordance with legal regulations. After removal, the area is thoroughly cleaned and, where required, air testing and clearance certification are carried out to ensure the home is safe for reoccupation.",
  "Domestic asbestos removal is essential for protecting household health, maintaining property safety, and ensuring compliance with regulations. Using professional services ensures peace of mind, knowing your home is free from asbestos hazards and safe for you and your family.",
];

export default function DomesticBlogPage() {
  return (
    <>
      <main>
        <BlogHero title="Domestic Asbestos Removal" />
        <BlogDetailContent
          title="Domestic Asbestos Removal"
          whatTitle="What is Domestic Asbestos Removal?"
          paragraphs={PARAGRAPHS}
          image="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eeed748303d57862f5aa.png"
          backHref="/blogs"
        />
      </main>
     
    </>
  );
}