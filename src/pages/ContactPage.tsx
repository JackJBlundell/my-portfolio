import React, { useEffect, useState, FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Mail, Clock, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import { CONTACT_FORM_URL } from '../utils/formEndpoint';
import {
  AI_CONSULTATION_AREA,
  AI_CONSULTATION_FORMATS,
  AI_CONSULTATION_INCLUDES,
  AI_CONSULTATION_PRICE,
  AI_CONSULTATION_QUERY,
  AI_CONSULTATION_SERVICE,
  AI_SERVICES_PATH,
  SLOT_OPTIONS,
  earliestBookingDate,
  isWeekend,
  latestBookingDate,
} from '../data/aiServices';

const EMPTY_FORM = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  message: '',
  // Only asked for AI consultations; sent at the top of the message
  date: '',
  slot: '',
  format: '',
  // Honeypot: hidden from people, so anything typed here came from a bot
  website: '',
};

// Links like /contact?service=ai-consultation open the form with that service already chosen
const SERVICE_QUERY_VALUES: Record<string, string> = {
  [AI_CONSULTATION_QUERY]: AI_CONSULTATION_SERVICE,
};

// "Tuesday 8 December"
const formatDay = (isoDate: string) =>
  new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [searchParams] = useSearchParams();
  const serviceFromLink = SERVICE_QUERY_VALUES[searchParams.get('service') ?? ''];

  // Set after the first render, so it also applies when the page was pre-rendered without the query
  useEffect(() => {
    if (serviceFromLink) {
      setFormData((current) => ({ ...current, service: serviceFromLink }));
    }
  }, [serviceFromLink]);

  const isConsultation = formData.service === AI_CONSULTATION_SERVICE;
  const dateIsWeekend = isConsultation && formData.date !== '' && isWeekend(formData.date);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (dateIsWeekend) {
      return;
    }
    setStatus('sending');

    // The contact Lambda has no date fields, so the requested follow-up leads the message
    const { date, slot, format, ...fields } = formData;
    const slotLabel = SLOT_OPTIONS.find((option) => option.value === slot)?.label;
    const payload = isConsultation
      ? { ...fields, message: `Preferred follow-up: ${formatDay(date)}, ${slotLabel}\nSession: ${format}\n\n${fields.message}` }
      : fields;

    try {
      if (!CONTACT_FORM_URL) {
        throw new Error('REACT_APP_CONTACT_FORM_URL is not set');
      }

      const response = await fetch(CONTACT_FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Contact form responded ${response.status}`);
      }

      setStatus('success');
      setFormData({ ...EMPTY_FORM, service: serviceFromLink ?? '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Blundell Technologies. Tell us about your project and receive a transparent quote within 24 hours."
        url="/contact"
      />

      <div className="page-header">
        <h1>{isConsultation ? `Book an AI Consultation · ${AI_CONSULTATION_PRICE}` : 'Get in Touch'}</h1>
        <p>
          {isConsultation
            ? `We come to you anywhere in ${AI_CONSULTATION_AREA}, or meet online, see how your business runs and produce full documentation of your options to save money and implement AI. Pick a day and we will follow up then.`
            : 'Tell us about your project and we will get back to you within 24 hours with a clear plan and transparent quote.'}
        </p>
      </div>

      <div className="contact-page">
        <div className="contact-info">
          {isConsultation ? (
            <>
              <h2>Your AI Consultation</h2>
              <p>
                <strong>{AI_CONSULTATION_PRICE}</strong> for a full consultation. We visit
                you anywhere in {AI_CONSULTATION_AREA}, or meet online, see how your business
                runs, and give you full written documentation of your options to save money and
                implement AI, with the savings we expect from each.
              </p>
              <p>
                <strong>Payment is upfront.</strong> When you send this form we invoice you for{' '}
                {AI_CONSULTATION_PRICE}, and your session goes ahead once it is paid.
              </p>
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
              <p>
                Building anything afterwards is quoted separately.{' '}
                <Link to={AI_SERVICES_PATH}>More about our AI Services</Link>
              </p>
            </>
          ) : (
            <>
              <h2>Let's Discuss Your Project</h2>
              <p>
                Whether you have a detailed specification or just an idea, we are happy
                to talk through your requirements and advise on the best approach.
                There is no obligation and no pressure.
              </p>
            </>
          )}

          <div className="contact-details">
            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <Mail size={20} />
              </div>
              <div>
                <h3>Email</h3>
                <a href="mailto:jackjblundell@gmail.com">jackjblundell@gmail.com</a>
              </div>
            </div>
            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <Clock size={20} />
              </div>
              <div>
                <h3>Response Time</h3>
                <p>Within 24 hours</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <MapPin size={20} />
              </div>
              <div>
                <h3>Location</h3>
                <p>Cardiff, South Wales, UK</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  className="form-input"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Smith"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address *</label>
                <input
                  className="form-input"
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="company">Company</label>
                <input
                  className="form-input"
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input
                  className="form-input"
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+44 7123 456789"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="service">Service of Interest</label>
              <select
                className="form-select"
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
              >
                <option value="">Select a service (optional)</option>
                <option value="Custom Software Development">Custom Software Development</option>
                <option value="Web Application Development">Web Application Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value={AI_CONSULTATION_SERVICE}>{AI_CONSULTATION_SERVICE} ({AI_CONSULTATION_PRICE})</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Cloud Infrastructure & DevOps">Cloud Infrastructure & DevOps</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Other">Other / Not Sure</option>
              </select>
            </div>

            {isConsultation && (
              <div className="form-group">
                <label className="form-label" htmlFor="format">Where Should We Meet? *</label>
                <select
                  className="form-select"
                  id="format"
                  name="format"
                  value={formData.format}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select one</option>
                  {AI_CONSULTATION_FORMATS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            )}

            {isConsultation && (
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="date">Preferred Day *</label>
                  <input
                    className="form-input"
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={earliestBookingDate()}
                    max={latestBookingDate()}
                    aria-describedby="date-hint"
                    aria-invalid={dateIsWeekend}
                  />
                  <p className={`form-hint${dateIsWeekend ? ' form-hint-error' : ''}`} id="date-hint">
                    {dateIsWeekend ? 'Please choose a weekday.' : 'Any weekday in the next four weeks.'}
                  </p>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="slot">Time of Day *</label>
                  <select
                    className="form-select"
                    id="slot"
                    name="slot"
                    value={formData.slot}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select one</option>
                    {SLOT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="message">
                {isConsultation ? 'What Would You Like to Automate? *' : 'Project Description *'}
              </label>
              <textarea
                className="form-textarea"
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder={
                  isConsultation
                    ? 'The tasks that take up your team\'s time. A rough idea is plenty.'
                    : 'Tell us about your project, goals, and any specific requirements...'
                }
              />
            </div>

            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="form-honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={status === 'sending'}
              style={{ width: '100%' }}
            >
              {status === 'sending' && 'Sending...'}
              {status === 'success' && 'Message Sent!'}
              {status === 'error' && 'Failed to Send'}
              {status === 'idle' && 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="form-message success">
                {isConsultation
                  ? 'Thank you, your consultation request is in. We will send your invoice and follow up on the day you chose to arrange your session, which goes ahead once the invoice is paid.'
                  : 'Thank you for reaching out. We will get back to you within 24 hours.'}
              </p>
            )}

            {status === 'error' && (
              <p className="form-message error">
                Something went wrong. Please try emailing us directly at jackjblundell@gmail.com.
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
