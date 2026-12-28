import { Link } from "react-router-dom";

const values = [
  {
    icon: "ri-heart-pulse-line",
    title: "Care comes first",
    description:
      "We keep patient comfort, safety, and the needs of care teams at the heart of what we do.",
  },
  {
    icon: "ri-tools-line",
    title: "Made for everyday use",
    description:
      "Practical healthcare furniture and equipment should make daily work easier and care spaces more functional.",
  },
  {
    icon: "ri-customer-service-2-line",
    title: "Here to help",
    description:
      "Our team is ready to help you explore the range and find the right products for your requirements.",
  },
];

function About() {
  return (
    <main className="font-['Open_sans',sans-serif] text-neutral-800">
      {/* Introduce the company alongside the healthcare imagery already used on the site. */}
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
              We bring together healthcare furniture and equipment to help
              create spaces that work better for patients and the people who
              care for them.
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
                src="/slider-1.jpeg"
                alt="Hospital bed and healthcare equipment from Excel Industries"
                className="aspect-[16/7] w-full rounded-xl object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg sm:left-8 sm:px-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-2xl text-brand">
                <i className="ri-heart-pulse-line" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-neutral-900">Patient care</p>
                <p className="text-sm text-neutral-500">Our priority</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explain the company's focus without relying on unverified dates or statistics. */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1000px,100%)] gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
              Who we are
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
              Supporting the spaces where care happens.
            </h2>
          </div>
          <div className="space-y-4 text-base leading-7 text-neutral-600">
            <p>
              At Excel Industries, we believe the right furniture and
              equipment can make a meaningful difference to the day-to-day
              experience of patients and healthcare teams.
            </p>
            <p>
              Our focus is on useful, dependable healthcare solutions—from
              hospital furniture to everyday essentials—presented clearly so
              you can explore the options that suit your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Highlight the principles that shape the products and service experience. */}
      <section className="bg-[#f8f9fa] px-4 py-16 sm:py-20">
        <div className="mx-auto w-[min(1120px,100%)]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
              What matters to us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
              Thoughtful support, at every step.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 text-2xl text-brand">
                  <i className={value.icon} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-neutral-900">
                  {value.title}
                </h3>
                <p className="mt-2 leading-7 text-neutral-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Give visitors a clear next step to browse or get in touch. */}
      <section className="bg-[#222222] px-4 py-14 text-white sm:py-16">
        <div className="mx-auto flex w-[min(1120px,100%)] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-300">
              Let’s find the right fit
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Have a healthcare requirement?
            </h2>
            <p className="mt-2 max-w-xl leading-7 text-white/75">
              Browse our products or get in touch with our team for help with
              your enquiry.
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
