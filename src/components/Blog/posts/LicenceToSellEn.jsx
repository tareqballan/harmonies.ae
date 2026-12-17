import BlogArticle from '../BlogArticle';
import { P, H2, H3, UL, OL, L } from '../../LegalPage/LegalPage';
import legal from '../../LegalPage/LegalPage.module.css';
import styles from '../Blog.module.css';
import { LICENCE_SOURCES } from './sources';

const FAQS = [
  {
    q: 'Can I sell on Instagram in the UAE without a licence?',
    a: "No. Selling products or services through social media in the UAE requires a trade or e-commerce licence from your emirate's economic department or a free zone. Home-based options such as Dubai's eTrader licence exist for individuals.",
  },
  {
    q: 'Is the eTrader licence the same as an e-commerce licence?',
    a: 'No. The eTrader licence is a home-based licence for one person in Dubai. A mainland or free-zone e-commerce licence is a full business licence that can support a company, staff and stock.',
  },
  {
    q: 'Do I need the advertiser permit to post my own products?',
    a: 'Not normally. Reporting on the UAE Media Council rules says people promoting their own products, or a company they own, on their own accounts are exempt. Influencers you pay to promote you need the permit.',
  },
  {
    q: 'Does the same licence work for TikTok Shop and WhatsApp?',
    a: "The licence covers your business activity, not one app. Check that your licence's activity matches what you sell, and check each platform's own seller requirements.",
  },
  {
    q: 'How long does Harmonies take to approve a seller?',
    a: 'Most applications are reviewed within 5–7 business days after all required documents are submitted.',
  },
];

const Sources = () => (
  <section>
    <H2 id="sources">Sources</H2>
    <ul className={`${legal.ul} ${styles.sources}`}>
      {LICENCE_SOURCES.map((s) => (
        <li key={s.url} className={legal.li}><L to={s.url}>{s.label}</L></li>
      ))}
    </ul>
  </section>
);

export default function LicenceToSellEn() {
  return (
    <BlogArticle slug="licence-to-sell-on-instagram-uae" lang="en" faqs={FAQS} after={<Sources />}>
      {(openSellerModal) => (
        <>
          <div className={styles.answer}>
            <P>
              <strong>Short answer: yes.</strong> If you sell products or services through Instagram, TikTok, WhatsApp
              or any other social media account in the UAE, you need a licence that covers that activity: a trade or
              e-commerce licence from your emirate&apos;s economic department, or a licence from a free zone. Home
              sellers usually start with a home-based licence such as Dubai&apos;s eTrader, Sharjah&apos;s Eitimad or
              Abu Dhabi&apos;s Tajer. Promoting your <strong>own</strong> products on your <strong>own</strong> account
              does not normally need the separate UAE Media Council advertiser permit, but anyone you pay to promote you
              does.
            </P>
          </div>
          <p className={styles.note}>
            This guide is general information, not legal advice. Rules, fees and eligibility change; always confirm
            with the authority that issues your licence.
          </p>

          <H2 id="why">Why do you need a licence to sell on social media in the UAE?</H2>
          <P>
            UAE rules treat selling online, including through social media, as commercial activity. Reporting on the
            UAE advertiser permit summarises the position: selling products or services through social media platforms
            requires a valid trade or e-commerce licence issued by the Department of Economic Development or a relevant
            free zone authority (Khaleej Times). Khaleej Times has also reported that selling on social media without a
            licence can lead to fines of up to AED 500,000.
          </P>
          <P>
            A licence also helps you grow. Payment providers, delivery companies and selling platforms often ask for
            one before they work with you, and buyers trust a shop that shows a registered business.
          </P>

          <H2 id="which-licence">Which licence should a social media seller get?</H2>
          <P>
            The right licence depends on where you live, whether you sell products or services, and whether you want
            to grow into a company. The main options:
          </P>

          <H3>Dubai: eTrader licence</H3>
          <P>
            Issued by Dubai&apos;s Department of Economy and Tourism (DET) through the Invest in Dubai portal. It is a
            home-based licence for one person selling online, mainly through social media, without an office or
            warehouse. It belongs to the individual (companies and partnerships cannot hold it), and applicants are
            asked for their social media account details. Eligibility, especially which nationalities may sell physical
            products, differs between sources, so check the current rules on the DET website before you apply.
          </P>

          <H3>Sharjah: Eitimad licence</H3>
          <P>
            Sharjah&apos;s Department of Economic Development offers the Eitimad licence for home-based businesses and
            businesses run through social networks. The official UAE government portal (
            <L to="https://u.ae/en/information-and-services/business/ecommerce">u.ae</L>) lists it under e-commerce
            licences.
          </P>

          <H3>Abu Dhabi: Tajer licence</H3>
          <P>
            The Abu Dhabi Department of Economic Development (ADDED) offers the Tajer Abu Dhabi licence for trading
            through websites and social media without an office. If you already hold an Abu Dhabi licence, you can add
            online trade as an activity instead of getting a new licence. You apply through TAMM. A Tajer licence
            covers Abu Dhabi only.
          </P>

          <H3>Mainland or free-zone e-commerce licence</H3>
          <P>
            If you plan to hire staff, hold stock in a warehouse, sell across the UAE at scale or open a company, a
            mainland commercial licence with an e-commerce activity, or a free-zone licence that allows online trading,
            is usually the better fit. It costs more, but it gives you a company that can sign contracts, open a
            business bank account and grow.
          </P>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr><th>Option</th><th>Issued by</th><th>Best for</th></tr>
              </thead>
              <tbody>
                <tr><td>eTrader</td><td>Dubai DET</td><td>One person selling from home in Dubai</td></tr>
                <tr><td>Eitimad</td><td>Sharjah DED</td><td>Home and social-media businesses in Sharjah</td></tr>
                <tr><td>Tajer Abu Dhabi</td><td>ADDED (via TAMM)</td><td>Online and social-media trade in Abu Dhabi</td></tr>
                <tr><td>Mainland e-commerce / free zone</td><td>Emirate DED or free zone authority</td><td>Growing brands with staff, stock or partners</td></tr>
              </tbody>
            </table>
          </div>

          <H2 id="advertiser-permit">Do you also need the UAE advertiser permit?</H2>
          <P>
            The UAE Media Council&apos;s advertiser permit is for people who publish promotional content on social
            media. According to reporting on the rules (Khaleej Times, Gulf News, The National), people who promote{' '}
            <strong>their own</strong> products or services, or those of a company they own, through their own account
            are exempt. The National reported that the grace period for the permit ended on 31 January 2026.
          </P>
          <P>What this means for a seller:</P>
          <UL
            items={[
              'Posting your own products on your own account: no advertiser permit needed, but you still need your trade licence.',
              'Paying an influencer or content creator to promote your shop: they need the permit. Ask to see it before you pay.',
              <>Employees or friends promoting your brand on their accounts: check the Media Council&apos;s rules at <L to="https://uaemc.gov.ae">uaemc.gov.ae</L>.</>,
            ]}
          />

          <H2 id="step-by-step">How do you get started, step by step?</H2>
          <OL
            items={[
              <><strong>Pick your licence</strong> using the table above and check the current fee and eligibility on the authority&apos;s website.</>,
              <><strong>Choose a trade name</strong> and the right activity (for example, selling clothing, cosmetics or handmade products). The activity on your licence should match what you sell.</>,
              <><strong>Apply online</strong> through the authority&apos;s portal (Invest in Dubai, Sharjah DED, TAMM, or your free zone).</>,
              <><strong>Register for VAT if you need to.</strong> Registration depends on your turnover; check the Federal Tax Authority&apos;s rules.</>,
              <><strong>Open a bank account</strong> for payouts. Payment providers and selling platforms pay out to an account in the licence holder&apos;s name.</>,
              <><strong>Put your business details on your profile</strong>, so customers know they are buying from a registered seller.</>,
            ]}
          />

          <H2 id="harmonies">Where does Harmonies fit in?</H2>
          <P>
            Harmonies is a Dubai-based social commerce platform for sellers who already sell through social media. Once
            you have your licence, you can apply to sell on Harmonies. You get a storefront, orders without manual
            messaging, delivery coordination, marketing support and sales insights in one place.
          </P>
          <P>
            To apply you need a valid UAE trade licence, the owner&apos;s Emirates ID or passport, a VAT certificate if
            you are VAT-registered, and bank account details for payouts. Most applications are reviewed within 5–7
            business days after all documents are in. Creating a seller account is free, with no monthly subscription.
            See <L to="/pricing">Pricing</L>, the <L to="/faqs">Seller FAQs</L> and the{' '}
            <L to="/seller-agreement">Seller Agreement</L> for details.
          </P>
          <button type="button" className={styles.cta} onClick={openSellerModal}>Apply to sell on Harmonies</button>
        </>
      )}
    </BlogArticle>
  );
}
