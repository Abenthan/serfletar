import { CLIENTS, CLIENTS_SECTION } from '../../data/siteData';
import './Clients.css';

export default function Clients() {
  return (
    <section className="clients" id="clientes">
      <div className="container">
        <span className="section-label">{CLIENTS_SECTION.label}</span>
        <h2 className="section-title">{CLIENTS_SECTION.title}</h2>
        <p className="section-subtitle">{CLIENTS_SECTION.subtitle}</p>
        <ul className="clients__grid">
          {CLIENTS.map((client) => (
            <li key={client.name} className="clients__item">
              <img
                src={client.logo}
                alt={client.alt}
                className="clients__logo"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
