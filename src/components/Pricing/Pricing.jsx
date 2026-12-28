import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Pricing.module.css';
import { useReveal } from '../../hooks/useReveal';
import { usePageMeta } from '../../hooks/usePageMeta';
import Footer from '../Footer/Footer';
import Nav from '../Nav/Nav';
import BecomeSellerModal from '../BecomeSellerModal/BecomeSellerModal';
import { BUILTIN_PLANS } from '../../data/builtinPlans';

const PAID_SERVICES = [
  { accent: '#FC635E', iconBg: 'rgba(252,99,94,.1)', iconColor: '#FC635E', icon: '💼', title: 'Business Management', desc: 'Hands-on operational support to run and scale your day-to-day.' },
  { accent: '#8A9BF7', iconBg: 'rgba(138,155,247,.12)', iconColor: '#5f76ce', icon: '🎨', title: 'Graphic Design', desc: 'Branding, product visuals, and creative assets that stand out.' },
  { accent: '#966ac2', iconBg: 'rgba(150,106,194,.12)', iconColor: '#966ac2', icon: '📱', title: 'Social Media Management', desc: 'Content, posting, and community management on your channels.' },
  { accent: '#34C759', iconBg: 'rgba(52,199,89,.12)', iconColor: '#1f9e46', icon: '📈', title: 'Marketing Campaigns', desc: 'Planned campaigns and promotions to drive new demand.' },
];

/** The packages managed in the dashboard; null while they load. */
function usePlans() {
  const [plans, setPlans] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch('/api/plans')
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((data) => { if (!cancelled) setPlans(Array.isArray(data) && data.length ? data : BUILTIN_PLANS); });
    return () => { cancelled = true; };
  }, []);
  return plans;
}

function SubscriptionFee({ fee, discountedFee }) {
  if (fee === 0) return 'No monthly subscription';
  if (discountedFee === null) return `AED ${fee} a month`;
  return <><s>AED {fee}</s> {discountedFee === 0 ? 'No monthly subscription' : `AED ${discountedFee} a month`}</>;
}

function PlanCard({ plan, onJoin }) {
  const pill = plan.recommended ? 'Recommended' : plan.noCommitments ? 'No commitments' : null;
  return (
    <article className={`${styles.planCard} ${plan.recommended ? styles.planCardDark : ''}`}>
      <div className={styles.planPillRow}>{pill && <span className={styles.planPill}>{pill}</span>}</div>
      <h2 className={styles.planName}>{plan.name}</h2>
      <p className={styles.planTagline}>{plan.tagline}</p>
      <div className={styles.planPrice}>
        <span className={styles.planPercent}>{plan.commission}%</span>
        <span className={styles.planPriceText}>
          commission, only when you sell<br />
          <strong><SubscriptionFee fee={plan.fee} discountedFee={plan.discountedFee} /></strong>
        </span>
      </div>
      {plan.includes && <p className={styles.planIncludes}>Everything in {plan.includes}, plus</p>}
      <ul className={styles.planFeatures}>
        {plan.features.map((item) => (
          <li key={item}><span className={styles.planCheck} aria-hidden="true">&#10003;</span>{item}</li>
        ))}
      </ul>
      {plan.whatWeAsk && (
        <div className={styles.planAsk}>
          <div className={styles.planAskTitle}>What we ask</div>
          {plan.whatWeAsk}
        </div>
      )}
      {plan.badges.length > 0 && (
        <ul className={styles.planBadges}>{plan.badges.map((b) => <li key={b}>{b}</li>)}</ul>
      )}
      <button type="button" className={styles.planBtn} onClick={onJoin}>Join Free</button>
    </article>
  );
}

export default function Pricing() {
  usePageMeta({
    title: 'Pricing | Harmonies Seller Packages',
    description: "Compare the Harmonies seller packages. No setup fees: you pay a commission only when you sell. Marketing and design services are available when you're ready to grow.",
    path: '/pricing',
  });

  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);
  const handleJoinNow = () => setIsSellerModalOpen(true);
  const closeSellerModal = () => setIsSellerModalOpen(false);

  const plans = usePlans();
  const paidRef = useReveal();
  const consultRef = useReveal();

  return (
    <div id="pricing-page" className={styles.page}>
      <Nav variant="light" onJoinNow={handleJoinNow} />

      <section className={styles.hero} data-screen-label="Hero">
        <span className={styles.heroDotA} />
        <span className={styles.heroDotB} />
        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>Pricing</div>
          <h1 className={styles.heroTitle}>
            Join for Free, <span className={styles.heroTitleGradient}>Pay When You Sell</span>
          </h1>
          <p className={styles.heroCopy}>Choose the package that fits your business. Opening your store costs nothing; you pay a commission only when you sell.</p>
        </div>
      </section>

      <section className={styles.planSection} data-screen-label="Packages" aria-busy={!plans}>
        <div className={styles.planGrid}>
          {plans?.map((plan) => <PlanCard key={plan.id} plan={plan} onJoin={handleJoinNow} />)}
        </div>
      </section>

      <section ref={paidRef} data-reveal className={styles.paidSection} data-screen-label="Paid Services">
        <div className={styles.paidHead}>
          <div className={styles.eyebrow}>Beyond the Packages</div>
          <h2 className={styles.paidHeading}>Need More Hands-On Support?</h2>
          <p className={styles.paidCopy}>Beyond your package, our team offers hands-on services for sellers who want extra support growing their brand.</p>
        </div>
        <div className={styles.paidGridWrap}>
          <div className={styles.paidGrid}>
            {PAID_SERVICES.map((s) => (
              <div key={s.title} className={styles.paidCard} style={{ '--card-accent': s.accent }}>
                <div className={styles.paidIcon} style={{ background: s.iconBg, color: s.iconColor }}>{s.icon}</div>
                <div className={styles.paidTitle}>{s.title}</div>
                <p className={styles.paidDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={consultRef} data-reveal className={styles.consultSection} data-screen-label="Consultation CTA">
        <div className={styles.consultInner}>
          <h2 className={styles.consultHeading}>Let&apos;s Design the Right Plan for You</h2>
          <p className={styles.consultCopy}>Every business is different, so these services aren&apos;t one-size-fits-all packages. Book a private meeting and we&apos;ll scope the right mix and pricing for your goals.</p>
          <Link to="/contact" className={styles.consultBtn}>Become a Seller</Link>
        </div>
      </section>

      <Footer />
      <BecomeSellerModal isOpen={isSellerModalOpen} onClose={closeSellerModal} />
    </div>
  );
}
