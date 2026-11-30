import { Link } from 'react-router';
import PageIntro from '../components/PageIntro.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

const guides = {
  culture: {
    title: 'Everyday Korean etiquette: a guide to observing and joining in',
    description: 'A practical introduction to greetings, polite requests, and shared public spaces. Etiquette changes with context, age, region, and personal preference, so use these as starting points rather than rigid rules.',
    sections: [
      ['Begin with a warm greeting', '“Annyeonghaseyo” (안녕하세요) is a polite everyday hello. A small nod or slight bow often accompanies a greeting, especially in a more formal introduction. You do not need to copy a deep bow; a friendly greeting and attentive manner are enough in most visitor situations.'],
      ['Use names and titles with care', 'When speaking with someone you have just met, a polite tone is a safe default. Korean speech has levels of formality, and first names may feel too familiar in some settings. Follow how the other person introduces themself and how people around you address one another.'],
      ['Be considerate in shared spaces', 'Keep your voice and belongings from taking over crowded trains, queues, cafés, and sidewalks. Offer space to people boarding or exiting first. Rules and signs take precedence: for example, some areas have designated priority seating or quiet expectations.'],
      ['Ask instead of guessing', 'A brief “Can I…?” or “Is this okay?” can prevent misunderstandings. If language is a barrier, show a translated phrase or point to the item you mean. A smile and patient pace help both sides communicate.'],
    ],
    checklist: ['Use a polite greeting when starting an interaction.', 'Watch local cues and adapt to the setting.', 'Ask before photographing people or entering private spaces.', 'Treat etiquette as context, not a test of whether someone is “Korean enough.”'],
    sources: [{ label: 'Korea.net: Things Newcomers Need to Know to Live in Korea (English guide)', href: 'https://www.korea.net/koreanet/fileDownload?fileUrl=+FILE%2FPDF%2Fgeneral%2F201209_liveinkorea_en.pdf' }],
  },
  food: {
    title: 'Your first Korean restaurant meal: what to expect at the table',
    description: 'Korean food is regional and varied. This guide explains a few familiar dining patterns without assuming every restaurant follows the same format.',
    sections: [
      ['A meal may arrive in several parts', 'A meal often includes a main dish with rice, soup, or small side dishes called banchan. Side dishes are commonly shared in the middle of the table; take a reasonable portion onto your own plate or into your own bowl where provided. Restaurants differ, so follow the setup in front of you.'],
      ['Check how the dish is meant to be eaten', 'Some dishes arrive ready to eat, while others are cooked at the table or intended to be shared. If a grill or burner is on the table, ask staff for help if you are unsure. For barbecue, staff may assist with cooking, but this varies by restaurant.'],
      ['Order clearly and mention dietary needs', 'Menus may show photos, Korean names, or numbered dishes. Pointing to a menu item is fine. If you have an allergy or dietary restriction, explain it before ordering and confirm ingredients with staff; do not rely on a dish name or photo alone.'],
      ['Keep payment and service expectations simple', 'Tipping is not generally expected in Korea. The Korea Tourism Organization notes that extra water or side dishes do not incur additional costs, though some restaurants use self-service stations. Follow posted instructions and ask staff if you need help.'],
    ],
    checklist: ['Check spice level and ingredients before ordering if they matter to you.', 'Look for a self-service water or side-dish station.', 'Use a menu photo or translation to communicate clearly.', 'Ask staff before operating tabletop grills or burners.'],
    sources: [{ label: 'VISITKOREA: About Korean Food', href: 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=460&vcontsId=140727' }],
  },
  shopping: {
    title: 'Shopping in Korea: compare, check, and keep your receipts',
    description: 'From neighborhood shops to department stores, a little preparation makes purchases easier. Tax refund rules are for eligible visitors and can change; confirm current eligibility with official guidance.',
    sections: [
      ['Check the product and the full price', 'Compare size, quantity, shade, ingredients, and unit price instead of relying only on packaging or promotional signs. For skincare and cosmetics, keep the product label or a photo of the ingredients if you need to check them later.'],
      ['Know the difference between duty-free and tax refund', 'Duty-free shops sell under a separate tax-free system. At participating tax-refund shops, you typically pay tax-inclusive prices and claim eligible tax back through the shop or a refund process. Signs and procedures vary; ask the cashier which system applies before paying.'],
      ['Keep your passport and receipts available when appropriate', 'The Korea Tourism Organization says eligible travelers may need to present a passport when requesting a refund and should keep refund receipts for departure procedures. Do not assume every store or purchase qualifies. Check the latest amount thresholds, eligibility, and airport process before relying on a refund.'],
      ['Ask about returns before opening or using an item', 'Return and exchange terms differ by shop and product. Check the receipt and ask whether sale items, opened cosmetics, or international purchases can be returned. Keep the original packaging until you are sure the item works for you.'],
    ],
    checklist: ['Compare product details and the final price.', 'Ask whether the shop participates in the tax-refund system.', 'Keep receipts and follow the current official departure instructions.', 'Confirm return terms before opening or using a purchase.'],
    sources: [
      { label: 'VISITKOREA: Shopping in Korea', href: 'https://english.visitkorea.or.kr/svc/contents/infoBscView.do?menuSn=212&vcontsId=140734' },
      { label: 'VISITKOREA: Duty Free & Tax Refunds', href: 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140736' },
    ],
  },
  travel: {
    title: 'Getting around Seoul: a first-time visitor’s bus and subway guide',
    description: 'Seoul’s public transport connects neighborhoods and major destinations. This guide covers the basic ride flow; routes, fares, card coverage, and services can change, so check official information on the day.',
    sections: [
      ['Plan the route before you leave', 'Use a current map or transit app to compare subway and bus options, estimated travel time, transfer points, and the station exit closest to your destination. Large stations can take several minutes to cross, so include time for walking inside the station.'],
      ['Prepare a payment method', 'A rechargeable transport card is a convenient option for many visitors, and single-journey subway tickets are available at stations. Card availability and supported payment methods differ, so confirm current options with the Korea Tourism Organization or Seoul Metropolitan Government before travel.'],
      ['Tap on and tap off', 'For Seoul buses, the city’s visitor guide describes boarding through the front door and tapping a transport card on the reader. When getting off, signal your stop and tap at the rear door. Tapping when you exit helps calculate eligible transfers; keep the same card available throughout the trip.'],
      ['Follow station signs and ask for help', 'Station signs commonly show line color, number, direction, exits, and transfer routes. Confirm the direction on the platform before boarding. If an elevator, step-free route, or luggage-friendly path matters, check the official station accessibility information in advance.'],
    ],
    checklist: ['Check the route and station exit before setting out.', 'Keep your ticket or transport card accessible.', 'Tap out when leaving a bus and keep one card for transfers.', 'Recheck fares, passes, and service status with official sources.'],
    sources: [
      { label: 'Seoul Metropolitan Government: Public Transportation for Visitors', href: 'https://english.seoul.go.kr/service/movement/public-transportation/2-subway/' },
      { label: 'VISITKOREA: Transportation Cards', href: 'https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140663' },
    ],
  },
};

export default function MenuDetailPage({ title }) {
  const guideKey = { 'Culture & Etiquette': 'culture', 'Food & Dining': 'food', 'Beauty & Shopping': 'shopping', 'Travel & Transit': 'travel' }[title];
  const guide = guides[guideKey] ?? guides.culture;
  usePageMeta(guide.title, guide.description);

  return (
    <article className="page-width document-page guide-page">
      <PageIntro eyebrow="Unbox Korea field guide" title={guide.title}>{guide.description}</PageIntro>
      <div className="guide-body">
        {guide.sections.map(([heading, body], index) => <section className="policy-section guide-section" key={heading}><span className="section-number">{String(index + 1).padStart(2, '0')}</span><h2>{heading}</h2><p>{body}</p></section>)}
        <section className="policy-section guide-checklist"><h2>Before you go</h2><ul>{guide.checklist.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="policy-section"><h2>Official sources and further reading</h2><ul className="guide-sources">{guide.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul><p className="guide-reviewed">Reviewed November 2026. Linked providers publish the latest service details; this independent guide is an introduction and is not a substitute for their current instructions.</p></section>
      </div>
      <Link className="home-read-link" to="/starterbox">← Back to all starter guides</Link>
    </article>
  );
}
