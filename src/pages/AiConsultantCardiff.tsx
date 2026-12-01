import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SEO from '../components/SEO';
import AiProjects from '../components/AiProjects';
import { absoluteUrl, breadcrumbList, ORGANIZATION_ID } from '../utils/seo';
import {
  AI_CAPABILITIES,
  AI_CARDIFF_PATH,
  AI_CONSULTATION_AMOUNT,
  AI_CONSULTATION_AREA,
  AI_CONSULTATION_CONTACT_PATH,
  AI_CONSULTATION_INCLUDES,
  AI_CONSULTATION_PAYMENT_NOTE,
  AI_CONSULTATION_PRICE,
  AI_SAVING_LABEL,
  AI_SERVICES_PATH,
  AI_VISIT_TOWNS,
  HOURS_SAVED_PER_WEEK,
} from '../data/aiServices';

const FAQS = [
  {
    question: 'Do you visit businesses outside Cardiff?',
    answer: `Yes. We visit businesses anywhere in ${AI_CONSULTATION_AREA}, including ${AI_VISIT_TOWNS.slice(1, -1).join(', ')} and ${AI_VISIT_TOWNS[AI_VISIT_TOWNS.length - 1]}. If you are outside ${AI_CONSULTATION_AREA}, we run the consultation as a virtual session instead, at the same price and with the same documentation.`,
  },
  {
    question: 'How much does an AI consultation cost?',
    answer: `${AI_CONSULTATION_PRICE}. That covers the on-site visit or virtual session and full written documentation of your options to save money and implement AI. ${AI_CONSULTATION_PAYMENT_NOTE}`,
  },
  {
    question: 'Why pay for a consultation?',
    answer:
      'Because you come away with something you can act on. Instead of a sales call, you get time on site with your team and full written documentation of every option to save money with AI, with the savings we expect from each. It is yours to keep, whether you ask us to build it, do it in-house or work with someone else.',
  },
  {
    question: 'Can you build what you recommend?',
    answer:
      'Yes. We are a software development company, not just advisers. We have built AI into products such as Safentia for Firerite in Caerphilly, and we can build and support your automation too. Any build is quoted separately after the consultation.',
  },
  {
    question: 'What kind of businesses do you work with?',
    answer:
      'Any business where a team spends hours on repetitive admin: emails, data entry, quotes and invoices, scheduling, reporting or answering the phone. That includes trades, professional services, retail, hospitality, property and manufacturing.',
  },
  {
    question: 'How much could AI save my business?',
    answer: `We estimate basic automation saves a typical small business ${AI_SAVING_LABEL} a year, by taking around ${HOURS_SAVED_PER_WEEK} hours a week of admin off a team. The consultation works out your own figure.`,
  },
];

const AiConsultantCardiff: React.FC = () => {
  const towns = AI_VISIT_TOWNS.map((name) => ({ '@type': 'City', name }));

  return (
    <>
      <SEO
        title="AI Consultant Cardiff & South Wales"
        description={`Cardiff-based AI consultants. On-site AI consultations across South Wales for ${AI_CONSULTATION_PRICE}, with full written documentation of where AI can save your business money, and the team to build it.`}
        url={AI_CARDIFF_PATH}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            '@id': absoluteUrl(`${AI_CARDIFF_PATH}#business`),
            name: 'Blundell Technologies',
            description: 'AI consultancy and AI automation for businesses in Cardiff and South Wales.',
            url: absoluteUrl(AI_CARDIFF_PATH),
            image: absoluteUrl('/og-image.jpg'),
            logo: absoluteUrl('/img/brand/logo-on-light.png'),
            email: 'jackjblundell@gmail.com',
            priceRange: '££',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Cardiff',
              addressRegion: 'Wales',
              addressCountry: 'GB',
            },
            areaServed: [...towns, { '@type': 'AdministrativeArea', name: 'South Wales' }],
            knowsAbout: ['Artificial intelligence', 'AI automation', 'Business process automation', 'AI chatbots', 'Large language models'],
            parentOrganization: { '@id': ORGANIZATION_ID },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'AI Consultation in Cardiff & South Wales',
            serviceType: 'AI consultancy',
            url: absoluteUrl(AI_CARDIFF_PATH),
            provider: { '@id': ORGANIZATION_ID },
            areaServed: [...towns, { '@type': 'AdministrativeArea', name: 'South Wales' }],
            offers: {
              '@type': 'Offer',
              name: 'On-site AI consultation',
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: AI_CONSULTATION_AMOUNT.replace('£', ''),
                priceCurrency: 'GBP',
                valueAddedTaxIncluded: false,
              },
              url: absoluteUrl(AI_CARDIFF_PATH),
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
          breadcrumbList([
            { name: 'Home', path: '/' },
            { name: 'AI Services', path: AI_SERVICES_PATH },
            { name: 'AI Consultant Cardiff', path: AI_CARDIFF_PATH },
          ]),
        ]}
      />

      <div className="page-header">
        <div className="breadcrumb" style={{ justifyContent: 'center' }}>
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to={AI_SERVICES_PATH}>AI Services</Link>
          <span className="breadcrumb-separator">/</span>
          <span>AI Consultant Cardiff</span>
        </div>
        <h1>AI Consultant in Cardiff &amp; South Wales</h1>
        <p>
          We come to your business, find where AI and automation can save you money, and give you
          full written documentation of your options. Then, if you want, we build it.
        </p>
        <div className="giveaway-header-cta">
          <Link to={AI_CONSULTATION_CONTACT_PATH} className="btn btn-primary btn-lg">
            Book a Consultation · {AI_CONSULTATION_PRICE}
          </Link>
        </div>
      </div>

      <div className="service-detail">
        <div className="service-detail-content">
          <p>
            Blundell Technologies is a software development company based in Cardiff. We help
            businesses across {AI_CONSULTATION_AREA} use AI to take repetitive work off their
            teams: reading emails and documents, entering data, drafting quotes, chasing invoices,
            scheduling, reporting and answering the phone.
          </p>
          <p>
            Unlike many AI consultants, we are engineers who build and run AI in real products. So
            the options we document are ones we know can be built, with honest estimates of what
            each will save.
          </p>
        </div>

        <section className="service-benefits">
          <h2>On-Site AI Consultations Across South Wales</h2>
          <div className="giveaway-panel">
            <span className="ai-price">
              {AI_CONSULTATION_AMOUNT} <small>+ VAT</small>
            </span>
            <h3>What your consultation includes</h3>
            <ul className="benefits-list">
              {AI_CONSULTATION_INCLUDES.map((item) => (
                <li key={item}>
                  <span className="benefit-check">
                    <Check size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="ai-payment-note">{AI_CONSULTATION_PAYMENT_NOTE}</p>
            <Link to={AI_CONSULTATION_CONTACT_PATH} className="btn btn-primary btn-lg ai-consultation-btn">
              Book a Consultation · {AI_CONSULTATION_PRICE}
            </Link>
          </div>
        </section>

        <section className="service-benefits">
          <h2>AI We Have Built</h2>
          <div className="service-detail-content">
            <p>
              Closest to home, we built AI-drafted assessment reports into Safentia, the fire
              risk assessment platform we created for Firerite in Caerphilly.
            </p>
          </div>
          <AiProjects />
        </section>

        <section className="service-benefits">
          <h2>AI Automation for South Wales Businesses</h2>
          <div className="service-detail-content">
            <p>
              We estimate basic automation saves a typical small business {AI_SAVING_LABEL} a
              year, or {HOURS_SAVED_PER_WEEK} hours of admin every week. These are the areas we
              look at in every consultation.
            </p>
          </div>
          <ul className="benefits-list">
            {AI_CAPABILITIES.map((capability) => (
              <li key={capability.title}>
                <span className="benefit-check">
                  <Check size={14} />
                </span>
                <span>
                  <strong>{capability.title}:</strong> {capability.text}
                </span>
              </li>
            ))}
          </ul>
          <Link to={AI_SERVICES_PATH} className="btn btn-outline">
            See Our AI Automation Services <ArrowRight size={16} />
          </Link>
        </section>

        <section className="service-benefits">
          <h2>Areas We Visit</h2>
          <div className="service-detail-content">
            <p>
              We are based in Cardiff and visit businesses across {AI_CONSULTATION_AREA}, including{' '}
              {AI_VISIT_TOWNS.slice(1, -1).join(', ')} and{' '}
              {AI_VISIT_TOWNS[AI_VISIT_TOWNS.length - 1]}. Further afield in the UK, we run the
              consultation as a virtual session.
            </p>
          </div>
        </section>

        <section className="service-benefits">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {FAQS.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="cta-section">
        <h2>Find Out Where AI Can Save Your Business Money</h2>
        <p>
          Book an on-site AI consultation anywhere in {AI_CONSULTATION_AREA} for{' '}
          {AI_CONSULTATION_PRICE}, or a virtual session from anywhere in the UK.
        </p>
        <Link to={AI_CONSULTATION_CONTACT_PATH} className="btn btn-primary btn-lg">
          Book a Consultation
        </Link>
      </section>
    </>
  );
};

export default AiConsultantCardiff;
