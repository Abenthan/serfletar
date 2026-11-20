import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { CONTACT, COMPANY } from '../../data/siteData';
import { getPublicConfig, submitContact } from '../../lib/api';
import './Contact.css';

type Status = 'idle' | 'sending' | 'success' | 'error';
type TurnstileApi = { render: (el: HTMLElement, opts: object) => void };

function getTurnstileApi(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

export default function Contact() {
  const { slug } = useParams();
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, '')}`;
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [siteKey, setSiteKey] = useState<string | null>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    getPublicConfig()
      .then((config) => setSiteKey(config.turnstileSiteKey))
      .catch(() => setSiteKey(null));
  }, []);

  useEffect(() => {
    if (!siteKey) return;
    const render = () => {
      const api = getTurnstileApi();
      if (api && widgetRef.current && !renderedRef.current) {
        renderedRef.current = true;
        api.render(widgetRef.current, { sitekey: siteKey });
      }
    };
    if (getTurnstileApi()) {
      render();
      return;
    }
    const existing = document.getElementById('cf-turnstile-script');
    if (existing) {
      existing.addEventListener('load', render);
      return;
    }
    const script = document.createElement('script');
    script.id = 'cf-turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.addEventListener('load', render);
    document.head.appendChild(script);
  }, [siteKey]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get('consentimiento') !== 'on') {
      setStatus('error');
      setMessage(CONTACT.consentRequired);
      return;
    }

    const turnstileToken =
      widgetRef.current?.querySelector<HTMLInputElement>(
        'input[name="cf-turnstile-response"]',
      )?.value ?? '';

    setStatus('sending');
    setMessage(CONTACT.sendingText);

    try {
      await submitContact({
        nombre: String(data.get('nombre') ?? ''),
        empresa: String(data.get('empresa') ?? ''),
        email: String(data.get('email') ?? ''),
        telefono: String(data.get('telefono') ?? ''),
        mensaje: String(data.get('mensaje') ?? ''),
        servicio_slug: slug ?? '',
        consentimiento: true,
        website: String(data.get('website') ?? ''),
        turnstileToken,
      });
      setStatus('success');
      setMessage(CONTACT.successText);
      form.reset();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : CONTACT.errorText);
    }
  }

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <span className="section-label">Contacto</span>
        <h2 className="section-title">{CONTACT.title}</h2>
        <p className="section-subtitle">{CONTACT.subtitle}</p>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__item">
              <div className="contact__item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <h4 className="contact__item-label">Correo electrónico</h4>
                <a href={`mailto:${COMPANY.email}`} className="contact__item-value">
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4 className="contact__item-label">Ubicación</h4>
                <span className="contact__item-value">{COMPANY.addressFull}</span>
              </div>
            </div>

            <div className="contact__item contact__item--whatsapp">
              <div className="contact__item-icon contact__item-icon--whatsapp">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <h4 className="contact__item-label">WhatsApp</h4>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact__item-value contact__item-value--whatsapp">
                  {COMPANY.whatsapp}
                </a>
              </div>
            </div>
          </div>

          <div className="contact__form-wrap">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-nombre">{CONTACT.form.nameLabel}</label>
                  <input id="contact-nombre" name="nombre" type="text" required minLength={2} maxLength={120} className="contact__input" placeholder={CONTACT.form.namePlaceholder} />
                </div>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-empresa">{CONTACT.form.companyLabel}</label>
                  <input id="contact-empresa" name="empresa" type="text" maxLength={120} className="contact__input" placeholder={CONTACT.form.companyPlaceholder} />
                </div>
              </div>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-email">{CONTACT.form.emailLabel}</label>
                  <input id="contact-email" name="email" type="email" required maxLength={160} className="contact__input" placeholder={CONTACT.form.emailPlaceholder} />
                </div>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-telefono">{CONTACT.form.phoneLabel}</label>
                  <input id="contact-telefono" name="telefono" type="tel" maxLength={40} className="contact__input" placeholder={CONTACT.form.phonePlaceholder} />
                </div>
              </div>
              <div className="contact__field">
                <label className="contact__label" htmlFor="contact-mensaje">{CONTACT.form.messageLabel}</label>
                <textarea id="contact-mensaje" name="mensaje" required minLength={10} maxLength={4000} className="contact__textarea" placeholder={CONTACT.form.messagePlaceholder} rows={5} />
              </div>

              <input
                type="hidden"
                name="servicio_slug"
                value={slug ?? ''}
                readOnly
              />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="contact__honeypot"
              />

              <label className="contact__consent" htmlFor="contact-consentimiento">
                <input id="contact-consentimiento" name="consentimiento" type="checkbox" required />
                <span>
                  {CONTACT.consentLabel}. Consulta nuestra{' '}
                  <a href={CONTACT.consentLink} target="_blank" rel="noopener noreferrer">
                    {CONTACT.consentLinkLabel}
                  </a>
                  .
                </span>
              </label>

              {siteKey ? <div ref={widgetRef} className="contact__captcha" /> : null}

              <button type="submit" className="btn btn-primary contact__submit" disabled={status === 'sending'}>
                {status === 'sending' ? CONTACT.sendingText : CONTACT.form.submitText}
              </button>

              {status === 'success' ? (
                <p className="contact__success-title">{CONTACT.successTitle}</p>
              ) : null}
              <p className={`contact__status contact__status--${status}`} aria-live="polite">
                {status === 'idle' ? '' : message}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
