"use client";
import Link from "next/link";

const BLOGS = [
  {
    slug: "domestic-asbestos-blogs",
    title: "Domestic Asbestos Removal",
    excerpt:
      "Our domestic asbestos removal service ensures safe, professional removal of hazardous materials from homes. We follow strict regulations, use approved methods, and prioritise family safety. From surveys to final clearance, our experienced team delivers reliable, compliant solutions that protect your property, health, and peace of mind throughout the entire process.",
    image:
      "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eee5a1dffcde51e1b015.png",
  },
  {
    slug: "commercial-asbestos-blogs",
    title: "Commercial Asbestos Removal",
    excerpt:
      "Our commercial asbestos removal service provides safe, efficient solutions for offices, shops, warehouses, and public buildings. We operate with minimal disruption, following strict health and safety regulations. From detailed assessments to certified clearance, our trained professionals ensure full compliance.",
    image:
      "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f8a29e7c13c403394b89.png",
  },
  {
    slug: "industrial-asbestos-blogs",
    title: "Industrial Asbestos Removal",
    excerpt:
      "Our industrial asbestos removal service is designed to handle complex, high-risk environments such as factories, plants, and industrial sites. Using advanced equipment and fully compliant procedures, our experienced team ensures safe containment, removal, and disposal, minimising downtime while protecting workers, operations, and the surrounding environment.",
    image:
      "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f8c174830367d163e044.png",
  },
];

export default function BlogGrid() {
  return (
    <section className="bg-white py-14 lg:py-18">
      <div className="max-w-site mx-auto px-5">

        {/* Section heading */}
        <h2 className="text-navy font-extrabold text-3xl text-center mb-10">Blogs</h2>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {BLOGS.map((blog) => (
            <div
              key={blog.slug}
              className="flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Card image */}
              <div className="overflow-hidden h-[220px] sm:h-[200px] lg:h-[220px]">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-6 gap-3">
                <h3 className="text-navy font-extrabold text-[17px] leading-snug">
                  {blog.title}
                </h3>
                <p className="text-muted text-[13.5px] leading-relaxed flex-1">
                  {blog.excerpt}
                </p>

                {/* Read More CTA */}
                <div className="pt-2">
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="inline-flex items-center gap-2 border-2 border-green text-navy font-bold text-sm px-5 py-2.5 rounded-md hover:bg-green hover:text-white hover:border-green transition-all duration-200"
                  >
                    Read More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}