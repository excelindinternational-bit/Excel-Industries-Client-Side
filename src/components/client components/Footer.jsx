import { Link } from "react-router-dom";
import logo from "../../assets/IMG_0760-removebg-preview.png";

function Footer() {
  return (
    <footer className="w-full border-t-4 border-brand bg-[#e4e4e4]  shadow ">
      <div className="mx-auto grid w-[85%] gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label="Excel Industries home" className="inline-block">
            <img
              src={logo}
              alt="Excel Industries"
              className="w-48 max-w-full"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 ">
            Reliable healthcare furniture and equipment, designed to support
            patient care, safety, and comfort.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="https://www.instagram.com/excel_industriess?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
              aria-label="Excel Industries on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl transition hover:border-pink-600 hover:bg-pink-600"
            >
              <i className="ri-instagram-line" aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/excelind.patna"
              target="_blank"
              rel="noreferrer"
              aria-label="Excel Industries on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl transition hover:border-sky-500 hover:bg-sky-500"
            >
              <i className="ri-facebook-box-line" aria-hidden="true" />
            </a>
            <a
              href="https://www.youtube.com/@excelindustries851"
              target="_blank"
              rel="noreferrer"
              aria-label="Excel Industries on YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl transition hover:border-red-500 hover:bg-red-500"
            >
              <i className="ri-youtube-line" aria-hidden="true" />
            </a>
            <a
              href="https://whatsapp.com/channel/0029VbCWWkjLNSZvmBcu1a46"
              target="_blank"
              rel="noreferrer"
              aria-label="Excel Industries on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl transition hover:border-green-500 hover:bg-green-500"
            >
              <i className="ri-whatsapp-line" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold uppercase tracking-wider">
            Quick links
          </h2>
          <ul className="space-y-3 text-sm ">
            <li>
              <Link className="transition " to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="transition " to="/products">
                Products
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="mb-4 text-base font-bold uppercase tracking-wider">
            Get in touch
          </h2>
          <ul className="space-y-4 text-sm ">
            <li className="flex items-start gap-3">
              <i
                className="ri-phone-fill mt-0.5 text-lg text-brand"
                aria-hidden="true"
              />
              <a
                className="transition "
                href="tel:+919334012534"
              >
                +91-933-401-2534
              </a>
            </li>
            <li className="flex items-start gap-3">
              <i
                className="ri-mail-fill mt-0.5 text-lg text-brand"
                aria-hidden="true"
              />
              <a
                className="transition hover:text-white"
                href="mailto:excelindustriess@gmail.com"
              >
                excelindustriess@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-[85%] flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Excel Industries. All rights
            reserved.
          </p>
          <p>Healthcare furniture you can rely on.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
