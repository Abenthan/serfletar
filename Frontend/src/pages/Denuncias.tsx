import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { DENUNCIAS } from '../data/siteData';
import { ApiError, getReportStatus, submitReport, type ReportStatus } from '../lib/api';
import { useSeo } from '../lib/seo';
import { useTurnstile } from '../lib/turnstile';
import './pages.css';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';
type LookupStatus = 'idle' | 'loading' | 'found' | 'notfound' | 'error';

function formatDate(value: string): string {
  return new Date(value).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function Denuncias() {
  useSeo({
    title: DENUNCIAS.title,
    description: DENUNCIAS.description,
    path: '/denuncias',
  });

  const { siteKey, widgetRef, getToken, resetWidget } = useTurnstile();
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formMessage, setFormMessage] = useState('');
  const [radicado, setRadicado] = useState('');
  const [anonimo, setAnonimo] = useState(false);
  const [lookupRadicado, setLookupRadicado] = useState('');
  const [lookupStatus, setLookupStatus] = useState<LookupStatus>('idle');
  const [lookupMessage, setLookupMessage] = useState('');
  const [lookupResult, setLookupResult] = useState<ReportStatus | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get('consentimiento') !== 'on') {
      setFormStatus('error');
      setFormMessage(DENUNCIAS.form.consentRequired);
      return;
    }

    const archivos = data
      .getAll('archivos')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    setFormStatus('sending');
    setFormMessage(DENUNCIAS.form.sendingText);

    try {
      const result = await submitReport({
        tipo: String(data.get('tipo') ?? ''),
        descripcion: String(data.get('descripcion') ?? ''),
        anonimo,
        nombre: anonimo ? '' : String(data.get('nombre') ?? ''),
        email: anonimo ? '' : String(data.get('email') ?? ''),
        telefono: anonimo ? '' : String(data.get('telefono') ?? ''),
        website: String(data.get('website') ?? ''),
        turnstileToken: getToken(),
        archivos,
      });
      setRadicado(result.radicado ?? '');
      setLookupRadicado(result.radicado ?? '');
      setFormStatus('success');
      setFormMessage(DENUNCIAS.successText);
      form.reset();
      setAnonimo(false);
      resetWidget();
    } catch (error) {
      setFormStatus('error');
      setFormMessage(error instanceof Error ? error.message : DENUNCIAS.errorText);
    }
  }

  async function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLookupStatus('loading');
    setLookupResult(null);
    setLookupMessage('');
    try {
      const result = await getReportStatus(lookupRadicado);
      setLookupResult(result);
      setLookupStatus('found');
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        setLookupStatus('notfound');
        setLookupMessage(DENUNCIAS.lookupEmpty);
      } else {
        setLookupStatus('error');
        setLookupMessage(DENUNCIAS.lookupError);
      }
    }
  }

  return (
    <>
      <Header />
      <main className="page-main">
        <section className="denuncia-hero">
          <div className="container denuncia-hero__inner">
            <span className="section-label">{DENUNCIAS.label}</span>
            <h1 className="section-title">{DENUNCIAS.heading}</h1>
            <p className="section-subtitle">{DENUNCIAS.intro}</p>
          </div>
        </section>

        <section className="denuncia-body">
          <div className="container denuncia__grid">
            <aside className="denuncia__notice" aria-labelledby="denuncia-aviso-title">
              <h2 id="denuncia-aviso-title" className="denuncia__notice-title">
                {DENUNCIAS.noticeTitle}
              </h2>
              {DENUNCIAS.notice.map((parrafo) => (
                <p className="denuncia__notice-text" key={parrafo.slice(0, 32)}>
                  {parrafo}
                </p>
              ))}
              <p className="denuncia__responsible">
                {DENUNCIAS.responsibleLabel}:{' '}
                <a href={`mailto:${DENUNCIAS.responsible}`}>{DENUNCIAS.responsible}</a>
              </p>
            </aside>

            <div className="denuncia__form-wrap">
              <h2 className="denuncia__section-title">{DENUNCIAS.form.title}</h2>

              {formStatus === 'success' ? (
                <div className="denuncia__success" role="status">
                  <h3 className="denuncia__success-title">{DENUNCIAS.successTitle}</h3>
                  <p>{DENUNCIAS.successText}</p>
                  {radicado ? <p className="denuncia__radicado">{radicado}</p> : null}
                </div>
              ) : null}

              <form className="denuncia__form" onSubmit={handleSubmit}>
                <div className="denuncia__field">
                  <label className="denuncia__label" htmlFor="denuncia-tipo">
                    {DENUNCIAS.form.typeLabel}
                  </label>
                  <select
                    id="denuncia-tipo"
                    name="tipo"
                    className="denuncia__input"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {DENUNCIAS.form.typePlaceholder}
                    </option>
                    {DENUNCIAS.types.map((tipo) => (
                      <option value={tipo} key={tipo}>
                        {tipo}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="denuncia__field">
                  <label className="denuncia__label" htmlFor="denuncia-descripcion">
                    {DENUNCIAS.form.descriptionLabel}
                  </label>
                  <textarea
                    id="denuncia-descripcion"
                    name="descripcion"
                    className="denuncia__textarea"
                    required
                    minLength={20}
                    maxLength={5000}
                    rows={6}
                    placeholder={DENUNCIAS.form.descriptionPlaceholder}
                  />
                </div>

                <div className="denuncia__anonymous">
                  <label className="denuncia__check" htmlFor="denuncia-anonimo">
                    <input
                      id="denuncia-anonimo"
                      name="anonimo"
                      type="checkbox"
                      checked={anonimo}
                      onChange={(event) => setAnonimo(event.target.checked)}
                    />
                    <span>{DENUNCIAS.form.anonymousLabel}</span>
                  </label>
                  <p className="denuncia__hint">{DENUNCIAS.form.anonymousHint}</p>
                </div>

                {!anonimo ? (
                  <>
                    <div className="denuncia__row">
                      <div className="denuncia__field">
                        <label className="denuncia__label" htmlFor="denuncia-nombre">
                          {DENUNCIAS.form.nameLabel}
                        </label>
                        <input
                          id="denuncia-nombre"
                          name="nombre"
                          type="text"
                          maxLength={120}
                          className="denuncia__input"
                        />
                      </div>
                      <div className="denuncia__field">
                        <label className="denuncia__label" htmlFor="denuncia-email">
                          {DENUNCIAS.form.emailLabel}
                        </label>
                        <input
                          id="denuncia-email"
                          name="email"
                          type="email"
                          maxLength={160}
                          className="denuncia__input"
                        />
                      </div>
                    </div>
                    <div className="denuncia__field">
                      <label className="denuncia__label" htmlFor="denuncia-telefono">
                        {DENUNCIAS.form.phoneLabel}
                      </label>
                      <input
                        id="denuncia-telefono"
                        name="telefono"
                        type="tel"
                        maxLength={40}
                        className="denuncia__input"
                      />
                    </div>
                  </>
                ) : null}

                <div className="denuncia__field">
                  <label className="denuncia__label" htmlFor="denuncia-archivos">
                    {DENUNCIAS.form.attachmentsLabel}
                  </label>
                  <input
                    id="denuncia-archivos"
                    name="archivos"
                    type="file"
                    multiple
                    className="denuncia__input"
                    accept=".pdf,.docx,.txt,.png,.jpg,.jpeg,.webp"
                  />
                  <p className="denuncia__hint">{DENUNCIAS.form.attachmentsHint}</p>
                </div>

                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="contact__honeypot"
                />

                <label className="denuncia__consent" htmlFor="denuncia-consentimiento">
                  <input
                    id="denuncia-consentimiento"
                    name="consentimiento"
                    type="checkbox"
                    required
                  />
                  <span>
                    {DENUNCIAS.form.consentLabel}. Consulta nuestra{' '}
                    <Link
                      to={DENUNCIAS.form.consentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {DENUNCIAS.form.consentLinkLabel}
                    </Link>
                    .
                  </span>
                </label>

                {siteKey ? <div ref={widgetRef} className="denuncia__captcha" /> : null}

                <button
                  type="submit"
                  className="btn btn-primary denuncia__submit"
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending'
                    ? DENUNCIAS.form.sendingText
                    : DENUNCIAS.form.submitText}
                </button>
              </form>

              <p
                className={`denuncia__status denuncia__status--${formStatus}`}
                aria-live="polite"
              >
                {formStatus === 'idle' ? '' : formMessage}
              </p>
            </div>
          </div>
        </section>

        <section className="denuncia-lookup" aria-labelledby="denuncia-consulta-title">
          <div className="container denuncia-lookup__inner">
            <h2 id="denuncia-consulta-title" className="denuncia__section-title">
              {DENUNCIAS.lookupTitle}
            </h2>

            <form className="denuncia__lookup-form" onSubmit={handleLookup}>
              <div className="denuncia__field">
                <label className="denuncia__label" htmlFor="denuncia-radicado">
                  {DENUNCIAS.lookupLabel}
                </label>
                <input
                  id="denuncia-radicado"
                  className="denuncia__input"
                  type="text"
                  required
                  pattern="DEN-[0-9]{4}-[0-9]{6}"
                  placeholder={DENUNCIAS.lookupPlaceholder}
                  value={lookupRadicado}
                  onChange={(event) => setLookupRadicado(event.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary denuncia__lookup-submit"
                disabled={lookupStatus === 'loading'}
              >
                {lookupStatus === 'loading' ? 'Consultando…' : DENUNCIAS.lookupSubmit}
              </button>
            </form>

            {lookupResult ? (
              <div className="denuncia__result">
                <h3 className="denuncia__result-title">{DENUNCIAS.lookupResultTitle}</h3>
                <p className="denuncia__result-row">
                  <span>Radicado</span>
                  <strong>{lookupResult.radicado}</strong>
                </p>
                <p className="denuncia__result-row">
                  <span>Estado</span>
                  <strong>
                    {DENUNCIAS.statusLabels[lookupResult.estado] ?? lookupResult.estado}
                  </strong>
                </p>
                <p className="denuncia__result-row">
                  <span>{DENUNCIAS.lookupCreated}</span>
                  <strong>{formatDate(lookupResult.created_at)}</strong>
                </p>
                <p className="denuncia__result-row">
                  <span>{DENUNCIAS.lookupUpdated}</span>
                  <strong>{formatDate(lookupResult.updated_at)}</strong>
                </p>
              </div>
            ) : null}

            <p
              className={`denuncia__status ${lookupStatus === 'notfound' || lookupStatus === 'error' ? 'denuncia__status--error' : ''}`}
              aria-live="polite"
            >
              {lookupStatus === 'notfound' || lookupStatus === 'error' ? lookupMessage : ''}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
