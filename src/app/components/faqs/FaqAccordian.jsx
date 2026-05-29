"use client";
import React from "react";
import FAQAccordionItem from "./FaqAccordianItem";

const faqData = [
  {
    id: 1,
    question: "Question 1: What is Asbestos ?",
    answer:
      "Asbestos is a group of naturally-occurring minerals composed of flexible, soft fibres that are resistant to heat and chemical. There are 6 primary types of asbestos, namely, amosite, actinolite, crocidolite, anthophyllite, chrysotile and tremolite. Since asbestos is resistant to corrosion, heat and electricity, it used to be a popular additive to a variety of products and widely used in construction. Asbestos is also an effective insulator. But, exposure to asbestos is highly toxic. If asbestos dust is ingested or inhaled, the mineral fibres can get trapped in the body permanently. It can cause scarring, inflammation and genetic damage. Asbestos exposure also causes mesothelioma and other forms of cancer. This is why you need to let professionals conduct a survey of your residential or commercial site before you can go ahead with your refurbishment plans. If the site contains asbestos, it is important that asbestos is removed expertly and safely.",
  },
  {
    id: 2,
    question: "Question 2: How do I know if I have Asbestos in my office or home?",
    answer:
      "There might be asbestos in your home or office, especially in the shingles, ceiling or floor tiles, siding, garage roofs and so on. The only way to know if there is asbestos is to have professionals from an asbestos removal company survey your home or office. If you are planning a refurbishment or if suspect materials are damaged, you can reach out to Asbestos Removal Team Manchester Ltd. Our technicians are highly trained, experienced and accredited professionals who will carry out the necessary tests.",
  },
  {
    id: 3,
    question: "Question 3: What are the Health risks from asbestos?",
    answer:
      "When asbestos is inhaled or ingested at large volumes, it can cause mesothelioma and asbestosis. The more asbestos is ingested, the bigger the risks of contracting cancer and other diseases. Typically, there is no safe level of asbestos exposure. This is why you need to make sure that asbestos removal and disposal is handled only by professionals. If the fibres become airborne, they can end up getting inhaled and causing genetic damage.",
  },
  {
    id: 4,
    question: "Question 4: What type of materials is asbestos found in??",
    answer:
      "Asbestos is found in building materials and some of the common materials include cement pipes, window glazing, duct tape/paper, stucco, cement board, plaster wall joints, vinyl floor tile, pipe insulation and fittings, sink insulation, ceiling tiles and panels, poured flooring, textured coatings and paints, furnace insulation, fire blankets, asphalt flooring, HVAC duct insulation, toilet tanks, roofing shingles, vinyl wall coverings, packing materials, AIB (asbestos insulation board) and so on. These are only a few of the common building materials that might contain asbestos. You can consult our technicians for final recommendations.",
  },
  {
    id: 5,
    question: "Question 5: Is it dangerous to touch asbestos??",
    answer:
      "Yes, it is dangerous to touch asbestos and it should be left untouched. If you need to remove asbestos from your home or office, make sure to contact professional asbestos removal firms like Asbestos Removal Team Manchester Ltd. Asbestos-containing materials and asbestos is not typically considered a danger to your health unless the fibres become airborne. Once the asbestos fibres are airborne, they can enter your lungs and pose a threat to your health.",
  },
  {
    id: 6,
    question: "Question 6: How much to remove an asbestos garage roof in Manchester ??",
    answer:
      "Asbestos removal in Manchester typically costs between £350 and £1000. The costs depend on the size of your commercial or residential property and asbestos-containing materials. You can get in touch for an obligation-free quote on asbestos shed removal, boiler removal or tile removal.",
  },
  {
    id: 7,
    question: "Question 7: What should I know about asbestos collection and how much does it cost?",
    answer:
      "The efficient and fast asbestos collection is key to making sure that your commercial or residential property in Manchester is a safe environment. Our technicians collect asbestos by wrapping it and they also safely dispose of asbestos on the same day whilst being compliant with all the legislative requirements in the UK. As a revered asbestos waste collection and disposal company in Manchester and Lancashire, we only charge for the exact weight of the asbestos that is removed. We charge asbestos collection at £2 per kilo.",
  },
  {
    id: 8,
    question: "Question 8: How much to remove an asbestos garage roof in Manchester ?",
    answer:
      "Single asbestos garage roofs in Manchester cost around £550.00 pounds to remove and double garage roofs in Manchester and Lancashire cost around £850.00 pounds to remove — this includes the waste disposal certificate. If you're in the process of buying a house that has an asbestos garage, or you already own a property that has one and you're wondering about asbestos garage removal in Manchester and Lancashire, please do not hesitate to contact us today for a free no-obligation affordable asbestos removal quote. Call: 01615246470. Any property built up until the late 1990s may have an asbestos garage. Asbestos is only dangerous once the fibers are released into the atmosphere, so an asbestos garage in good condition will pose no Danger To Health.",
  },
];

const FAQAccordionSection = () => {
  const leftFaqs = faqData.slice(0, 4);
  const rightFaqs = faqData.slice(4, 8);

  return (
    <section className="bg-white py-14 px-4 font-[Nunito_Sans]">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#f5a623] font-bold text-xs tracking-widest uppercase mb-2">
            STILL NOT SURE?
          </p>
          <h2 className="text-[#0d1117] text-3xl md:text-4xl font-extrabold">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <div>
            {leftFaqs.map((faq) => (
              <FAQAccordionItem key={faq.id} question={faq.question} answer={faq.answer} />
            ))}
          </div>
          <div>
            {rightFaqs.map((faq) => (
              <FAQAccordionItem key={faq.id} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQAccordionSection;