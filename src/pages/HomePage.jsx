import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta.js';

const guides = [
  { to: '/starterbox/culture', number: '01', title: 'Read the room: everyday Korean etiquette', text: 'A practical introduction to greetings, shared spaces, and polite ways to ask for help.' },
  { to: '/starterbox/food', number: '02', title: 'Your first meal at a Korean restaurant', text: 'Understand the menu, shared side dishes, ordering, and a few useful phrases before you sit down.' },
  { to: '/starterbox/travel', number: '03', title: 'Getting around Seoul by bus and subway', text: 'Learn the basic tap-on, transfer, and route-planning habits that make a first ride easier.' },
  { to: '/starterbox/shopping', number: '04', title: 'A thoughtful guide to shopping in Korea', text: 'Plan purchases, check return terms, and make sense of product labels and tax-refund signs.' },
];

export default function HomePage() {
  usePageMeta('Korea travel and culture guides', 'Practical, carefully sourced guides to Korean culture, food, shopping, and getting around Seoul.');

  return (
    <div className="page-width document-page home-editorial">
      <header className="home-editorial-hero">
        <p className="eyebrow">A PRACTICAL FIELD GUIDE</p>
        <h1>Get to know Korea,<br /><em>one useful detail at a time.</em></h1>
        <p className="page-lead">Unbox Korea is an independent English-language guide for visitors and curious readers. Start with clear explanations of local customs, Korean food, shopping, and public transport—then use the official resources linked in each guide to check details before you travel.</p>
        <Link className="primary-link home-start-link" to="/starterbox">Browse the Korea starter guides <ArrowRight size={15} /></Link>
      </header>
      <section className="home-guide-section" aria-labelledby="featured-guides-heading">
        <div className="home-section-heading"><p className="eyebrow">START HERE</p><h2 id="featured-guides-heading">Four guides for your first steps</h2><p>Each guide gives you a short explanation, practical steps, and links to official sources for current information.</p></div>
        <div className="content-grid home-guide-grid">
          {guides.map((guide) => <article className="content-card" key={guide.number}><span className="section-number">FIELD NOTE {guide.number}</span><h3><Link className="home-guide-link" to={guide.to}>{guide.title}</Link></h3><p>{guide.text}</p><Link className="home-read-link" to={guide.to}>Read the guide <ArrowRight size={14} /></Link></article>)}
        </div>
      </section>
      <aside className="home-editorial-note"><strong>How we prepare these guides</strong><p>We explain the context behind common travel questions, link to government and tourism sources where practical details can change, and label general guidance clearly. We do not run a public discussion board or offer account features at this time.</p><Link className="inline-link" to="/about">Read about this project and our editorial approach</Link></aside>
    </div>
  );
}
