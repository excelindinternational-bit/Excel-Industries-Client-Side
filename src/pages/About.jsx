import { Link } from "react-router-dom";

const productRanges = [
  { icon: "ri-hospital-line", label: "Hospital Furniture" },
  { icon: "ri-stethoscope-line", label: "Medical Equipment" },
  { icon: "ri-surgical-mask-line", label: "Operation Theatre Equipment" },
  { icon: "ri-temp-hot-line", label: "Sterilizing Equipment" },
  { icon: "ri-flask-line", label: "Hospital Hollowares" },
  { icon: "ri-graduation-cap-line", label: "School Furniture" },
  { icon: "ri-building-4-line", label: "Office Furniture" },
];

const pillars = [
  {
    icon: "ri-building-2-line",
    title: "Modern Infrastructure",
    description:
      "Our well-ventilated Patna manufacturing unit is equipped with advanced production and testing machinery operated by trained technicians and regularly upgraded for consistent output.",
  },
  {
    icon: "ri-lightbulb-flash-line",
    title: "Research & Development",
    description:
      "A dedicated R&D wing continuously develops new models and innovative designs aligned with modern technology, evolving market needs, and client preferences.",
  },
  {
    icon: "ri-customer-service-2-line",
    title: "24×7 Service & Support",
    description:
      "Our round-the-clock technical service department and nationwide marketing team provide prompt assistance, professional consultation, and dependable after-sales support.",
  },
];

const certifications = [
  { code: "ISO 9001:2008", detail: "Quality Management" },
  { code: "ISO 13485:2012", detail: "Medical Devices Quality" },
  { code: "ISO 14001:2004", detail: "Environmental Management" },
  { code: "OHSAS 18001:2007", detail: "Health & Safety" },
  { code: "CE Certified", detail: "International Compliance" },
  { code: "NSIC Registered", detail: "National Small Industries" },
];

const whyUs = [
  { icon: "ri-shield-check-line", title: "ISO certified quality products" },
  { icon: "ri-factory-line", title: "State-of-the-art infrastructure" },
  { icon: "ri-heart-pulse-line", title: "Comfortable, durable & reliable" },
  { icon: "ri-layout-grid-line", title: "Exclusive product range" },
  { icon: "ri-team-line", title: "Experienced, qualified technicians" },
  { icon: "ri-microscope-line", title: "Dedicated R&D department" },
  { icon: "ri-truck-line", title: "On-time delivery" },
  { icon: "ri-thumb-up-line", title: "Customer satisfaction" },
  { icon: "ri-price-tag-3-line", title: "Affordable price & low maintenance" },
];

const clients = [
  "AIIMS",
  "PMCH",
  "IGIMS",
  "RMRIMS",
  "Paras Hospitals",
  "Ford Hospital",
  "Government Hospitals",
  "Private Hospitals & Nursing Homes",
  "Indian Railways",
  "Civil Surgeon Cum CMO",
  "Public Health Institutes",
  "Ordnance Factory Board",
  "Geological Survey of India",
  "NTPC",
  "BSEB",
  "BSNL",
  "Government Schools",
  "Kendriya Vidyalaya",
  "Jawahar Navodaya Vidyalaya",
  "Secretariat",
];

function About() {
  return (
    <main className="font-['Open_sans',sans-serif] text-neutral-800">
      {/* Hero Section */}
      <section className="bg-[#f8f9fa] px-4 py-14 sm:py-20">
        <div className="mx-auto grid w-[min(1120px,100%)] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-brand">
              <span className="h-0.5 w-8 bg-brand" aria-hidden="true" />
              About Excel Industries
            </p>
            <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-neutral-900 sm:text-5xl">
              Better care starts with{" "}
              <span className="text-brand">the right support.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
              Founded in 2010 in Patna, Bihar, Excel Industries is a leading
              manufacturer and supplier of hospital equipment, hospital
              furniture, school furniture, and office furniture across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Explore our products
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-6 py-3 font-semibold text-neutral-800 transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Talk to our team
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl shadow-neutral-900/10 sm:p-3">
              <img
                src="/Gemini_Generated_Image_6bbd34f2b36ee258.webp"
                alt="Hospital bed and healthcare equipment from Excel Industries"
                className="aspect-16/7 w-full rounded-xl object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg sm:left-8 sm:px-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-2xl text-brand">
                <i className="ri-award-line" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-neutral-900">Since 2010</p>
                <p className="text-sm text-neutral-500">Patna, Bihar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are & Mission */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1120px,100%)] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
              Who we are
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
              Reliable manufacturing built for evolving needs.
            </h2>
            <div className="mt-6 rounded-xl border border-red-100 bg-red-50/60 p-5">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-brand">
                <i className="ri-focus-2-line text-lg" aria-hidden="true" />
                Our Mission
              </p>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                To deliver complete customer satisfaction through an exclusive
                range of products at affordable prices—backed by prompt service
                and professional consultation.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-base leading-7 text-neutral-600">
            <p>
              Since our inception in 2010, Excel Industries has earned a strong
              reputation as a trusted manufacturer and supplier in the domestic,
              national, and global markets. Our growth is driven by dependable,
              comfortable, and effective products that remain accessible and
              affordable.
            </p>
            <p>
              Beyond our core healthcare lineup, we are also among the largest
              manufacturers of school and office furniture in the region—serving
              institutions across both major cities and the remotest parts of
              the market.
            </p>

            {/* Product Categories */}
            <div className="pt-4">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-neutral-900">
                Our Product Portfolio
              </p>
              <div className="flex flex-wrap gap-2.5">
                {productRanges.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#f8f9fa] px-4 py-2 text-sm font-medium text-neutral-800"
                  >
                    <i className={`${item.icon} text-brand`} aria-hidden="true" />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure, R&D & Services */}
      <section className="bg-[#f8f9fa] px-4 py-16 sm:py-20">
        <div className="mx-auto w-[min(1120px,100%)]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
              Capabilities & Support
            </p>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
              Built on expertise, innovation, and service.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 text-2xl text-brand">
                  <i className={pillar.icon} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 leading-7 text-neutral-600">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Policy & Certifications */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto w-[min(1120px,100%)]">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
                Quality Policy & Assurance
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
                Strict standards at every stage of production.
              </h2>
              <p className="mt-4 leading-7 text-neutral-600">
                Our products are designed in line with IS specifications and
                international quality norms, with dedicated in-house quality
                controllers inspecting workmanship, durability, comfort, and
                safety before dispatch.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.code}
                  className="rounded-xl border border-neutral-200 bg-[#f8f9fa] p-4 text-center transition hover:border-brand/40 hover:bg-white"
                >
                  <i
                    className="ri-verified-badge-fill text-2xl text-brand"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-sm font-bold text-neutral-900">
                    {cert.code}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#f8f9fa] px-4 py-16 sm:py-20">
        <div className="mx-auto w-[min(1120px,100%)]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
              Why Excel Industries
            </p>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
              What sets us apart.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3.5 rounded-xl border border-neutral-200 bg-white px-5 py-4 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-xl text-brand">
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <p className="font-semibold text-neutral-800">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Esteemed Clientele */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto w-[min(1120px,100%)] text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
            Our Clientele
          </p>
          <h2 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
            Trusted by leading institutions across India.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-neutral-600">
            We supply hospitals, government departments, PSUs, and educational
            institutions nationwide.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {clients.map((client) => (
              <span
                key={client}
                className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-xs"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#222222] px-4 py-14 text-white sm:py-16">
        <div className="mx-auto flex w-[min(1120px,100%)] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-300">
              Let’s build a long-term partnership
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Looking for reliable equipment or furniture?
            </h2>
            <p className="mt-2 max-w-xl leading-7 text-white/75">
              Your success is our success. Reach out to our team for product
              details, pricing, or custom institutional requirements.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact us
            <i className="ri-arrow-right-line" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;