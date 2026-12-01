import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import SEO from '../components/SEO';
import AiProjects from '../components/AiProjects';
import { scrollToSection } from '../utils/scrollToSection';
import { absoluteUrl, breadcrumbList, ORGANIZATION_ID } from '../utils/seo';
import {
  AI_CAPABILITIES,
  AI_CARDIFF_PATH,
  AI_CONSULTATION_CONTACT_PATH,
  AI_CONSULTATION_INCLUDES,
  AI_CONSULTATION_AMOUNT,
  AI_CONSULTATION_AREA,
  AI_CONSULTATION_PAYMENT_NOTE,
  AI_CONSULTATION_PRICE,
  AI_FAQS,
  AI_PROCESS,
  AI_SAVING_LABEL,
  AI_SERVICES_PATH,
  AI_TAGLINE,
  HOURLY_COST,
  HOURS_SAVED_PER_WEEK,
  HOURS_SAVED_PER_YEAR,
  SAVING_BREAKDOWN,
  WORKING_WEEKS,
  formatPounds,
} from '../data/aiServices';

// Hash links would only scroll once (the hash doesn't change on a second click), so scroll directly
const jumpTo = (sectionId: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  scrollToSection(sectionId);
};

const AiServicesPage: React.FC = () => {
  return (
    <>
      <SEO
        title="AI Automation & AI Consultancy for UK Businesses"
        description={`Custom AI that automates the repetitive work in your business: documents, email, admin, data entry, reporting and phones. We estimate basic automation saves a typical small business ${AI_SAVING_LABEL} a year. Book an AI consultation (${AI_CONSULTATION_PRICE}), on-site in ${AI_CONSULTATION_AREA} or virtual.`}
        url={AI_SERVICES_PATH}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'AI Automation Services',
            serviceType: 'AI automation',
            description: AI_TAGLINE,
            url: absoluteUrl(AI_SERVICES_PATH),
            provider: { '@id': ORGANIZATION_ID },
            areaServed: { '@type': 'Country', name: 'United Kingdom' },
            offers: {
              '@type': 'Offer',
              name: 'AI consultation',
              description: `On-site in ${AI_CONSULTATION_AREA} or virtual, with full written documentation of options to save money and implement AI.`,
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: AI_CONSULTATION_AMOUNT.replace('£', ''),
                priceCurrency: 'GBP',
                valueAddedTaxIncluded: false,
              },
              url: absoluteUrl(AI_SERVICES_PATH),
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: AI_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
            url: absoluteUrl(AI_SERVICES_PATH),
          },
          breadcrumbList([
            { name: 'Home', path: '/' },
            { name: 'AI Services', path: AI_SERVICES_PATH },
          ]),
        ]}
      />

      <div className="page-header">
        <div className="breadcrumb" style={{ justifyContent: 'center' }}>
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span>AI Services</span>
        </div>
        <span className="giveaway-eyebrow">
          <span className="ai-new-badge">New</span> AI Services
        </span>
        <h1>AI Automation That Does the Busywork</h1>
        <p>{AI_TAGLINE}</p>

        <div className="giveaway-header-cta">
          <Link to={AI_CONSULTATION_CONTACT_PATH} className="btn btn-primary btn-lg">
            Book a Consultation · {AI_CONSULTATION_PRICE}
          </Link>
          <a href="#build" onClick={jumpTo('build')} className="btn btn-outline btn-lg">
            What We Can Build
          </a>
        </div>

        <div className="giveaway-stats">
          <div>
            <strong>{AI_SAVING_LABEL}</strong>
            <span>Estimated saving a year</span>
          </div>
          <div>
            <strong>{HOURS_SAVED_PER_WEEK} hrs</strong>
            <span>Of admin back every week</span>
          </div>
          <div>
            <strong>{AI_CONSULTATION_AMOUNT}</strong>
            <span>Consultation + VAT</span>
          </div>
        </div>
      </div>

      <div className="service-detail">
        <section className="service-benefits">
          <h2>Where {AI_SAVING_LABEL} a Year Comes From</h2>
          <div className="service-detail-content">
            <p>
              We automated the repetitive work in our own business first. This is our estimate of
              what the same basic automation saves a typical small business, task by task, with
              staff time costed at £{HOURLY_COST} an hour over {WORKING_WEEKS} weeks.
            </p>
          </div>
          <table className="ai-savings-table">
            <thead>
              <tr>
                <th scope="col">Task automated</th>
                <th scope="col">Hours a week</th>
                <th scope="col">Saving a year</th>
              </tr>
            </thead>
            <tbody>
              {SAVING_BREAKDOWN.map((item) => (
                <tr key={item.task}>
                  <td>{item.task}</td>
                  <td>{item.hoursPerWeek}</td>
                  <td>{formatPounds(item.perYear)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td>{HOURS_SAVED_PER_WEEK}</td>
                <td>{AI_SAVING_LABEL}</td>
              </tr>
            </tfoot>
          </table>
          <p className="giveaway-note">
            That is {HOURS_SAVED_PER_YEAR.toLocaleString('en-GB')} hours a year your team gets
            back. Every business is different, so the consultation works out your own figure.
          </p>
        </section>

        <section id="build" className="service-benefits">
          <h2>What We Can Build</h2>
          <div className="service-detail-content">
            <p>
              Every system is built for your business, around the tools you already use. These are
              the areas where AI saves businesses the most time.
            </p>
          </div>
          <div className="giveaway-stack-grid">
            {AI_CAPABILITIES.map((capability) => (
              <div key={capability.title} className="giveaway-stack-card">
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
                <ul>
                  {capability.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="service-benefits">
          <h2>AI We Have Built</h2>
          <div className="service-detail-content">
            <p>
              We don't just advise on AI. We build it into real products, and these are running
              today.
            </p>
          </div>
          <AiProjects />
        </section>

        <section className="service-benefits">
          <h2>How It Works</h2>
          <ol className="giveaway-timeline">
            {AI_PROCESS.map((step, index) => (
              <li key={step.title}>
                <span className="giveaway-timeline-when">Step {index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="consultation" className="service-benefits">
          <h2>Book a Consultation</h2>
          <div className="giveaway-panel">
            <span className="ai-price">
              {AI_CONSULTATION_AMOUNT} <small>+ VAT</small>
            </span>
            <h3>A full AI consultation for your business</h3>
            <p>
              We come to you anywhere in {AI_CONSULTATION_AREA}, or meet online, see how your
              business runs, and produce full documentation of your options to save money and
              implement AI. Pick a day that suits you and we'll follow up then. Building anything
              afterwards is quoted separately.
            </p>
            <p className="ai-payment-note">{AI_CONSULTATION_PAYMENT_NOTE}</p>
            <p>
              Based in South Wales? Read more about our{' '}
              <Link to={AI_CARDIFF_PATH}>AI consultant service in Cardiff and South Wales</Link>.
            </p>
            <p className="ai-includes-heading">What's included</p>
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
            <Link to={AI_CONSULTATION_CONTACT_PATH} className="btn btn-primary btn-lg ai-consultation-btn">
              Book a Consultation · {AI_CONSULTATION_PRICE}
            </Link>
          </div>
        </section>

        <section className="service-benefits">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {AI_FAQS.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default AiServicesPage;
