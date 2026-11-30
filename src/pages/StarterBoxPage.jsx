import { Link } from 'react-router';
import PageIntro from '../components/PageIntro.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

const guides = [
  ['culture', 'Culture & Etiquette', 'A low-pressure guide to greetings, polite requests, shared spaces, and reading everyday social cues.', 'Start with a greeting, observe what people around you do, and follow their lead. Customs vary by setting and generation; a respectful question is usually better than assuming one rule fits everyone.'],
  ['food', 'Food & Dining', 'How Korean meals are commonly served, what to expect at the table, and simple phrases for ordering.', 'Many meals pair a main dish with rice, soup, and small shared side dishes. Restaurant styles differ: some are designed for communal cooking, while others serve individual portions. Check the menu and ask staff about spice, allergens, or portion size when needed.'],
  ['shopping', 'Beauty & Shopping', 'A considered approach to product labels, payment, returns, and tourist tax refunds.', 'Compare the total price and product details before buying. Keep receipts, check the shop’s return policy, and look for an authorized Tax Refund sign if you may qualify. Refund rules and limits change, so confirm them with the Korea Tourism Organization before departure.'],
  ['travel', 'Travel & Transit', 'A simple first-ride checklist for Seoul buses and subways, transfers, and accessible route planning.', 'Check your route before boarding, keep a transit card or ticket ready, and follow station signs to the correct platform. On buses, use the front entrance and tap in; when leaving, signal your stop and tap out so transfer discounts can be applied when eligible.'],
];

export default function StarterBoxPage() {
  usePageMeta('Korea Starter Guides', 'Original practical introductions to Korean etiquette, food, shopping, and public transportation.');

  return (
    <article className="page-width document-page">
      <PageIntro eyebrow="Unbox Korea field guide" title="A useful place to begin.">
        These short guides answer the first questions many visitors have. They focus on context and practical habits, then point to official sources for details that can change, such as fares, opening hours, refund eligibility, and local services.
      </PageIntro>
      <div className="info-list starter-guide-list">
        {guides.map(([id, title, description, summary], index) => (
          <section className="info-row starter-guide" id={id} key={id}>
            <span className="section-number">FIELD NOTE {String(index + 1).padStart(2, '0')}</span>
            <div><h2><Link className="inline-link" to={`/starterbox/${id}`}>{title}</Link></h2><p>{description}</p><p>{summary}</p><Link className="home-read-link" to={`/starterbox/${id}`}>Read the complete guide</Link></div>
          </section>
        ))}
      </div>
      <aside className="editorial-note">Information reviewed November 2026. Korea-wide customs and services vary by region and provider. For time-sensitive decisions, check the official source linked in each guide shortly before your visit.</aside>
    </article>
  );
}
