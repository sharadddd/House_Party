import { PARTY_DATA } from '../data/party';
import { SparkleIcon } from './Icons';
import './HouseRulesSection.css';

export function HouseRulesSection() {
  const { houseRules } = PARTY_DATA;

  return (
    <section id="rules" className="club-section rules-section" aria-labelledby="rules-heading">
      <div className="club-container rules-container">
        <header className="section-header rules-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>Evening Etiquette · {PARTY_DATA.clubName}</span>
          </p>
          <h2 id="rules-heading" className="section-title gold-foil-text">
            {houseRules.heading}
          </h2>
          <p className="section-subtitle">{houseRules.agreementNote}</p>
          <div className="gold-rule" />
        </header>

        <div className="rules-card" data-reveal>
          <ol className="rules-list">
            {houseRules.items.map((rule, index) => (
              <li key={index} className="rules-item">
                <span className="rules-item__num" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="rules-item__text">{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
