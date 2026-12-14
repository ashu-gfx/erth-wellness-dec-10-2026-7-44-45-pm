import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  FlaskConical,
  Leaf,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { FaqItem, PageRoute, TESTIMONIALS } from '../data/storeData';

export const TestimonialsCarouselSection: React.FC = () => {
  const [page, setPage] = useState(1); // Shows Sarah M., James R., Daniel M. or David L., Amanda K., Brian T.
  const totalPages = Math.ceil(TESTIMONIALS.length / 3);
  const visible = TESTIMONIALS.slice(page * 3, page * 3 + 3);

  return (
    <section className="bg-[#FBF7EE] py-14 sm:py-16 px-5 sm:px-8">
      <div className="max-w-[1160px] mx-auto">
        <h2 className="text-center text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#141814] mb-10">
          Trusted By Over 350,000+ Customers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[195px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-[#EFE9DA] text-center"
            >
              <div>
                <h3 className="text-[17px] font-bold text-[#141814] leading-snug">
                  {item.quoteTitle}
                </h3>
                <p className="mt-3 text-[13px] text-[#3F443F] leading-[1.6]">{item.quoteBody}</p>
              </div>
              <div className="mt-5 text-xs font-bold text-[#141814]">— {item.author}</div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Testimonial slide ${idx + 1}`}
                onClick={() => setPage(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                  page === idx
                    ? 'bg-[#9FE800]'
                    : 'border border-[#A4A198] bg-transparent hover:border-[#141814]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => setPage((prev) => (prev - 1 + totalPages) % totalPages)}
              className="w-9 h-9 rounded-full border border-[#D4CFC2] text-[#2A2E2A] hover:border-[#141814] flex items-center justify-center transition-colors cursor-pointer bg-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => setPage((prev) => (prev + 1) % totalPages)}
              className="w-9 h-9 rounded-full bg-[#9FE800] hover:bg-[#B2F524] text-[#0B1F14] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TrustworthySection: React.FC<{ oregonLabel?: boolean }> = ({
  oregonLabel = true,
}) => (
  <section id="trust-section" className="bg-[#0B1F14] text-white py-16 sm:py-20 px-5 sm:px-8">
    <div className="max-w-[1160px] mx-auto text-center">
      <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] [text-wrap:balance]">
        Trustworthy Products For
        <br />
        Your Wellbeing
      </h2>
      <p className="mt-3 text-xs sm:text-[13px] text-white/80 font-medium">
        Trusted by 350,000+ Customers · Backed by 33,000+ Verified Reviews · Est. 2018
      </p>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            icon: Leaf,
            title: oregonLabel ? 'Grown In Oregon & California' : 'Made In The USA',
            desc: oregonLabel
              ? 'All Erth Wellness Products Are Farm Bill-Compliant And Tested To Meet Strict Federal Standards—So You Can Shop With Confidence.'
              : 'Made In The USA With Premium Ingredients, Crafted To The Highest Purity And Potency Standards.',
          },
          {
            icon: ShieldCheck,
            title: 'Made With Safety In Mind',
            desc: 'From Sourcing To Testing, Every Product Is Third-Party Verified For Purity And Consistency—Clean And Reliable Every Time.',
          },
          {
            icon: FlaskConical,
            title: 'Lab Verified Quality',
            desc: 'Every Batch Is Third-Party Tested For Purity And Potency, With Transparent COAs Available For Every Product.',
          },
          {
            icon: Smile,
            title: 'Money Back Guarantee',
            desc: 'Not Satisfied? Return Within 30 Days For A Full Refund—No Questions Asked.',
          },
        ].map((pillar) => {
          const IconComp = pillar.icon;
          return (
            <div key={pillar.title} className="trust-pillar flex flex-col items-center px-2">
              <div className="w-14 h-14 flex items-center justify-center text-white mb-4">
                <IconComp className="w-11 h-11 stroke-[1.35]" />
              </div>
              <h3 className="text-[15px] font-bold text-white mb-2">{pillar.title}</h3>
              <p className="text-[11.5px] leading-[1.6] text-white/75 max-w-[250px]">
                {pillar.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export const FaqBlock: React.FC<{ heading: string; items: FaqItem[] }> = ({ heading, items }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setOpenIds((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-5">
        <h2 className="text-[32px] sm:text-[42px] font-bold leading-[1.06] tracking-[-0.02em] text-[#141814] whitespace-pre-line">
          {heading}
        </h2>
      </div>

      <div className="lg:col-span-7 divide-y divide-[#DFD8C8] border-b border-[#DFD8C8]">
        {items.map((faq) => {
          const isOpen = !!openIds[faq.id];
          return (
            <div key={faq.id} className="py-4">
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="text-[12.5px] sm:text-[13px] font-semibold tracking-[0.04em] uppercase text-[#1C201C] group-hover:text-[#0B1F14]">
                  {faq.question}
                </span>
                <span className="text-[#1C201C] shrink-0">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              {isOpen && (
                <p className="mt-3 text-xs sm:text-[13px] text-[#4E534E] leading-relaxed pr-6">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const StateSelectorBar: React.FC<{
  selectedState: string;
  onOpenStateModal: () => void;
}> = ({ selectedState, onOpenStateModal }) => (
  <div className="bg-[#FBF7EE] py-7 text-center text-[11px] text-[#555A55] space-y-0.5">
    <div>State: {selectedState}</div>
    <button
      type="button"
      onClick={onOpenStateModal}
      className="text-[#3B5BFF] underline hover:text-[#2341D1] cursor-pointer"
    >
      To change states, click here
    </button>
  </div>
);

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAccount: () => void;
  onOpenSubInfo: () => void;
  onShowToast: (msg: string) => void;
}

export const FooterSection: React.FC<FooterProps> = ({
  onNavigate,
  onOpenAccount,
  onOpenSubInfo,
  onShowToast,
}) => {
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSaved(true);
    setEmail('');
    onShowToast('Welcome to Erth Wellness! Check your inbox for 15% off.');
  };

  return (
    <footer className="bg-[#0B1F14] text-white pt-14 pb-10 px-5 sm:px-8 relative">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-10">
          <button
            type="button"
            onClick={() => {
              onNavigate({ view: 'home' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex flex-col leading-[0.82] select-none text-left cursor-pointer"
          >
            <span className="font-serif font-extrabold text-[40px] sm:text-[46px] tracking-[-0.04em]">
              Erth
            </span>
            <span className="font-serif font-extrabold text-[38px] sm:text-[44px] tracking-[-0.04em]">
              wellness
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-white">Sign Up &amp; Save</h3>
            <p className="mt-2.5 text-xs text-white/75 leading-relaxed max-w-xs">
              Join the Erth Wellness contact list for discounts, giveaways, and hemp education
              directly to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2 max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                aria-label="Email Address"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-transparent border border-white/30 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#9FE800]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#9FE800] hover:bg-[#B2F524] text-[#0B1F14] text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {saved ? 'Joined!' : 'Join Now'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold tracking-[0.08em] uppercase text-white/90 mb-3.5">
              SHOP
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              {[
                { label: 'Gummies', route: { view: 'mushroom-gummies' } as PageRoute },
                { label: 'Chocolates', route: { view: 'chocolates' } as PageRoute },
                { label: 'Tinctures', route: { view: 'sleep-recovery' } as PageRoute },
                { label: 'Topicals', route: { view: 'topicals' } as PageRoute },
                { label: 'Pets', route: { view: 'collection', title: 'Daily Pet Co.', filterBrand: 'DAILY PET CO.' } as PageRoute },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(link.route);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#9FE800] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold tracking-[0.08em] uppercase text-white/90 mb-3.5">
              RESOURCES
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onShowToast('Support email: support@erthwellness.com')}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Account Manager
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onShowToast('Privacy Policy: Zero third-party data resale.')}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'sleep-recovery' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onShowToast('Wholesale inquiries: support@erthwellness.com')}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Wholesale
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onShowToast('30-Day Money-Back Guarantee applies to all orders.')}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSubInfo}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Subscribe and save
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'sample-sizes' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#9FE800] transition-colors cursor-pointer"
                >
                  Digital Catalog
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div>
              <h4 className="text-xs font-bold text-white mb-3">Follow Our Socials</h4>
              <div className="flex items-center gap-2.5">
                {['X', 'IG', 'FB', 'P'].map((social) => (
                  <a
                    key={social}
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault();
                      onShowToast(`Follow Erth Wellness on ${social}`);
                    }}
                    aria-label={`Follow on ${social}`}
                    className="w-8 h-8 rounded-full border border-[#9FE800]/60 text-[#9FE800] hover:bg-[#9FE800] hover:text-[#0B1F14] flex items-center justify-center text-[11px] font-bold transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="font-bold text-white">Contact</div>
              <div className="text-white/85">support@erthwellness.com</div>
              <div className="text-white/75">Monday to Friday: 8am - 4pm PST</div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => onShowToast('Live specialist chat is open Mon–Fri 8am–4pm PST.')}
                className="w-full py-2 px-4 rounded-md border border-white/30 hover:border-[#9FE800] text-[10.5px] font-bold tracking-[0.06em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>CHAT NOW</span>
              </button>
              <a
                href="tel:18888043784"
                className="w-full py-2 px-4 rounded-md border border-white/30 hover:border-[#9FE800] text-[10.5px] font-bold tracking-[0.06em] uppercase flex items-center justify-center gap-2 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>1-888-804-3784</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 text-center text-[10.5px] text-white/65 leading-relaxed max-w-4xl mx-auto">
          THC Disclaimer: All Erth Wellness, Native Extracts, Arthridiol, and Daily Pet Co.
          products contain less than 0.3% Delta-9 THC (by weight). Road Trip products contain no THC
          or hemp/cannabis ingredients. FDA Disclosure: These statements have not been evaluated by
          the FDA. Products are not intended to diagnose, treat, cure, or prevent any disease.
        </div>

        <div className="mt-5 text-center text-[10px] tracking-[0.12em] uppercase text-white/50">
          ERTH WELLNESS · EST. 2018 · BOTANICAL FORMULATIONS
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#9FE800] hover:bg-[#B2F524] text-[#0B1F14] shadow-xl flex flex-col items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <ArrowUp className="w-4 h-4 stroke-[2.4]" />
        <span className="text-[7px] font-black tracking-wider uppercase leading-none mt-0.5">
          TOP
        </span>
      </button>
    </footer>
  );
};
