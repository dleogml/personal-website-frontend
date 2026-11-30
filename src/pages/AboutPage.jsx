import { Link } from 'react-router';
import PageIntro from '../components/PageIntro.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

const storyTopics = [
  { number: '01 / OUR PURPOSE', title: 'Useful context for curious readers', text: 'Unbox Korea is an independent English-language guide to Korean culture and travel. We explain everyday customs and practical questions so visitors can make sense of the places and experiences around them.' },
  { number: '02 / HOW WE RESEARCH', title: 'Clear explanations with source links', text: 'Our guides are written for this site and organized around a reader’s practical question. Where details can change, we link to official sources such as the Korea Tourism Organization and Seoul Metropolitan Government, and avoid presenting old fares, dates, or eligibility thresholds as current.' },
  { number: '03 / OUR LIMITS', title: 'An independent starting point', text: 'Unbox Korea is not a government agency, booking service, or local emergency service. Cultural practices vary among people and settings. Use the linked official information for current rules and contact the relevant provider when making a time-sensitive decision.' },
];

export default function AboutPage() {
  usePageMeta('About', 'Learn about Unbox Korea, its editorial approach, and advertising disclosure.');

  return (
    <article className="page-width document-page">
      <PageIntro eyebrow="About Unbox Korea" title="Context for exploring Korea.">
        Unbox Korea publishes practical English-language guides for people learning about Korea or preparing to visit. Each guide is designed to answer a real first question and help readers continue their research with reliable sources.
      </PageIntro>
      <section className="about-section" id="story-mission" aria-labelledby="story-heading">
        <h2 className="subsection-heading" id="story-heading">Our Story &amp; Mission</h2>
        <div className="content-grid">
          {storyTopics.map((topic) => <section className="content-card" key={topic.number}><span className="section-number">{topic.number}</span><h3>{topic.title}</h3><p>{topic.text}</p></section>)}
        </div>
      </section>
      <section className="about-section disclosure-section" id="editorial-approach" aria-labelledby="editorial-heading">
        <h2 className="subsection-heading" id="editorial-heading">Editorial approach</h2>
        <div className="info-list">
          <section className="info-row"><span className="section-number">01</span><div><h3>Corrections and updates</h3><p>We review guides when linked official guidance changes or a correction is identified. Each guide shows a review date and points to the relevant primary source so readers can check the latest details directly.</p></div></section>
          <section className="info-row"><span className="section-number">02</span><div><h3>Reader-first publishing</h3><p>We publish selected guides after preparing their explanations and sources. We do not operate a public discussion board, user-submitted listings, or account service, so pages do not promise community features that are unavailable.</p></div></section>
        </div>
      </section>
      <section className="about-section disclosure-section" id="disclosure" aria-labelledby="disclosure-heading">
        <h2 className="subsection-heading" id="disclosure-heading">Advertising &amp; Affiliate Disclosure</h2>
        <div className="info-list">
          <section className="info-row"><span className="section-number">01</span><div><h3>Advertising</h3><p>This site is configured for Google AdSense. Ads are provided by Google and may use cookies or similar technologies; details and available choices are explained in our <Link className="inline-link" to="/privacy">Privacy Policy</Link>. Advertising does not determine the content of our guides.</p></div></section>
          <section className="info-row"><span className="section-number">02</span><div><h3>Affiliate relationships</h3><p>We do not currently publish affiliate links or paid recommendations. If that changes, we will identify the relationship near the relevant content.</p></div></section>
        </div>
      </section>
    </article>
  );
}
