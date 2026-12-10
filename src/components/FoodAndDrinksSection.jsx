import { useEffect, useRef, useState } from 'react';
import feastBanquetDesktop from '../assets/feast-banquet-desktop.webp';
import feastBanquetMobile from '../assets/feast-banquet-mobile.webp';
import feastBiryani from '../assets/feast-biryani.webp';
import feastElixirs from '../assets/feast-elixirs.webp';
import feastKebabs from '../assets/feast-kebabs.webp';
import feastZeroProof from '../assets/feast-zero-proof.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GlassIcon, SparkleIcon, UtensilsIcon } from './Icons';
import './FoodAndDrinksSection.css';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Menu' },
  { id: 'food', label: 'Food (Veg & Non-Veg)' },
  { id: 'non-alcoholic', label: 'Zero-Proof' },
  { id: 'alcoholic', label: '21+ Bar' },
];

const FOOD_COURSE_GROUPS = [
  {
    id: 'mains',
    title: 'Tandoor & Royal Mains',
    match: new Set(['Lucknowi Kebabs', 'Biryani', 'Paneer Tikka', 'Chicken Tikka']),
  },
  {
    id: 'plates',
    title: 'Artisan Plates & Comforts',
    match: new Set(['Pizza', 'Pasta', 'Sliders', 'Momos', 'Loaded Fries']),
  },
  {
    id: 'sweets',
    title: 'Patisserie & Sweets',
    match: new Set(['Brownies', 'Plum Cake']),
  },
];

/** Group flat menu items into refined culinary courses while preserving every entry. */
function buildFoodCourses(items) {
  const assigned = new Set();
  const courses = FOOD_COURSE_GROUPS.map((group) => {
    const matched = items.filter((item) => {
      if (group.match.has(item)) {
        assigned.add(item);
        return true;
      }
      return false;
    });
    return { id: group.id, title: group.title, items: matched };
  }).filter((course) => course.items.length > 0);

  const extras = items.filter((item) => !assigned.has(item));
  if (extras.length > 0) {
    courses.push({ id: 'selections', title: "Chef's Selections", items: extras });
  }
  return courses;
}

/** Shared luxury drink menu card supporting Alcoholic (21+) and Zero-Proof sections. */
function DrinkMenuCard({
  variant,
  imageSrc,
  imageAlt,
  imagePosition,
  badgeText,
  title,
  subtitle,
  items,
  isSolo,
}) {
  const isAlcoholic = variant === 'alcoholic';
  return (
    <article
      className={`feast-card feast-card--drink ${isAlcoholic ? 'feast-card--elixir' : 'feast-card--zero'} ${isSolo ? 'feast-card--solo' : ''}`}
      data-reveal
    >
      <div className="feast-drink-media">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="feast-drink-media__img"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
          loading="lazy"
          decoding="async"
        />
        <div className="feast-drink-media__scrim" aria-hidden="true" />
        <div className="feast-elixir-bubbles" aria-hidden="true">
          {isAlcoholic ? (
            <>
              <span className="elixir-bubble elixir-bubble--1" />
              <span className="elixir-bubble elixir-bubble--2" />
              <span className="elixir-bubble elixir-bubble--3" />
              <span className="elixir-bubble elixir-bubble--4" />
              <span className="elixir-bubble elixir-bubble--5" />
            </>
          ) : (
            <>
              <span className="elixir-bubble elixir-bubble--cyan elixir-bubble--a" />
              <span className="elixir-bubble elixir-bubble--gold elixir-bubble--b" />
              <span className="elixir-bubble elixir-bubble--cyan elixir-bubble--c" />
            </>
          )}
        </div>
        <span className={`age-badge ${isAlcoholic ? '' : 'age-badge--zero'}`}>{badgeText}</span>
      </div>

      <div className="feast-card__body">
        <div className="feast-card__header">
          <span className={`feast-card__icon ${isAlcoholic ? 'feast-card__icon--wine' : 'feast-card__icon--emerald'}`}>
            <GlassIcon size={19} />
          </span>
          <div className="feast-card__titles">
            <h3 className="feast-card__title">{title}</h3>
            <p className="feast-card__subtitle">{subtitle}</p>
          </div>
        </div>

        <ul className="feast-menu-list feast-menu-list--drinks">
          {items.map((item) => (
            <li key={item} className="feast-menu-entry">
              <span className="feast-menu-entry__diamond" aria-hidden="true" />
              <span className="feast-menu-entry__name">{item}</span>
              <span className="feast-menu-entry__rule" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function FoodAndDrinksSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeFilter, setActiveFilter] = useState('all');
  const [effectsActive, setEffectsActive] = useState(false);

  const { foodAndDrinks } = PARTY_DATA;
  const showFood = activeFilter === 'all' || activeFilter === 'food';
  const showNonAlcoholic = activeFilter === 'all' || activeFilter === 'non-alcoholic';
  const showAlcoholic = activeFilter === 'all' || activeFilter === 'alcoholic';
  const isSingleFilter = activeFilter !== 'all';
  const foodCourses = buildFoodCourses(foodAndDrinks.food);

  // Pause steam/bubble animations whenever section leaves viewport
  useEffect(() => {
    if (prefersReducedMotion) {
      setEffectsActive(false);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEffectsActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setEffectsActive(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="menu"
      className={`club-section feast-section ${effectsActive ? 'is-animating' : 'is-paused'}`}
      aria-labelledby="menu-heading"
    >
      {/* Candlelit supper table backdrop */}
      <div className="feast-scene" aria-hidden="true">
        <picture className="feast-scene__picture">
          <source media="(min-width: 768px)" srcSet={feastBanquetDesktop} />
          <img
            src={feastBanquetMobile}
            alt=""
            className="feast-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="feast-scene__vignette" />
        <div className="feast-scene__seam feast-scene__seam--top" />
        <div className="feast-scene__seam feast-scene__seam--bottom" />
      </div>

      <div className="club-container feast-container">
        <header className="section-header feast-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>The Midnight Feast · Table &amp; Elixir Bar</span>
          </p>
          <h2 id="menu-heading" className="section-title gold-foil-text feast-header__title">
            Food &amp; Drinks
          </h2>
          <p className="section-subtitle feast-header__subtitle">
            From charcoal-seared Lucknowi kebabs and saffron biryani to craft zero-proof coolers and festive midnight pours.
          </p>
          <div className="gold-rule" />
        </header>

        {/* Interactive Luxury Segmented Menu Tabs */}
        <div className="feast-tabs-wrap" data-reveal>
          <div className="feast-tabs" role="tablist" aria-label="Filter menu categories">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === option.id}
                className={`feast-tab ${activeFilter === option.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveFilter(option.id);
                  window.setTimeout(() => {
                    window.dispatchEvent(new Event('club:layout-change'));
                  }, 40);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`feast-layout ${isSingleFilter ? 'feast-layout--single' : ''}`}>
          {showFood && (
            <article className="feast-card feast-card--food" data-reveal>
              {/* Dual editorial food photography showcase with rising steam */}
              <div className="feast-photo-strip">
                <div className="feast-photo-tile">
                  <img
                    src={feastKebabs}
                    alt="Charcoal-grilled Lucknowi seekh kebabs and charred paneer tikka on dark slate"
                    className="feast-photo-tile__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="feast-photo-tile__scrim" aria-hidden="true" />
                  <span className="feast-photo-tile__tag">Charcoal Grill</span>
                </div>
                <div className="feast-photo-tile">
                  <img
                    src={feastBiryani}
                    alt="Steaming saffron royal biryani served in a hammered brass vessel by candlelight"
                    className="feast-photo-tile__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="feast-photo-tile__scrim" aria-hidden="true" />
                  <span className="feast-photo-tile__tag">Midnight Platter</span>
                </div>

                {/* Rising warm translucent steam curls */}
                <div className="feast-steam-layer" aria-hidden="true">
                  <span className="steam-plume steam-plume--1" />
                  <span className="steam-plume steam-plume--2" />
                  <span className="steam-plume steam-plume--3" />
                </div>
              </div>

              <div className="feast-card__body feast-card__body--food">
                <div className="feast-card__header">
                  <span className="feast-card__icon">
                    <UtensilsIcon size={19} />
                  </span>
                  <div className="feast-card__titles">
                    <h3 className="feast-card__title">Kitchen &amp; Sweets</h3>
                    <p className="feast-card__subtitle">{foodAndDrinks.foodNote}</p>
                  </div>
                </div>

                <div className="feast-courses">
                  {foodCourses.map((course) => (
                    <div key={course.id} className="feast-course">
                      <h4 className="feast-course__heading">{course.title}</h4>
                      <ul className="feast-menu-list">
                        {course.items.map((item) => (
                          <li key={item} className="feast-menu-entry">
                            <span className="feast-menu-entry__diamond" aria-hidden="true" />
                            <span className="feast-menu-entry__name">{item}</span>
                            <span className="feast-menu-entry__rule" aria-hidden="true" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )}

          {(showNonAlcoholic || showAlcoholic) && (
            <div className={`feast-drinks-stack ${isSingleFilter ? 'feast-drinks-stack--single' : ''}`}>
              {showAlcoholic && (
                <DrinkMenuCard
                  variant="alcoholic"
                  imageSrc={feastElixirs}
                  imageAlt="Amber single-malt whisky on an ice sphere beside a deep burgundy red wine glass on a candlelit obsidian bar"
                  imagePosition="center 55%"
                  badgeText={foodAndDrinks.alcoholic.ageNotice}
                  title="Alcoholic Drinks (21+)"
                  subtitle="Evening pours & cellar classics"
                  items={foodAndDrinks.alcoholic.items}
                  isSolo={isSingleFilter && !showNonAlcoholic}
                />
              )}

              {showNonAlcoholic && (
                <DrinkMenuCard
                  variant="zero"
                  imageSrc={feastZeroProof}
                  imageAlt="Chilled emerald mint Virgin Mojito served in cut crystal on candlelit stone"
                  imagePosition="center 48%"
                  badgeText="Zero Proof"
                  title="Non-Alcoholic Drinks (Zero Proof)"
                  subtitle="Chilled coolers & winter warmers"
                  items={foodAndDrinks.nonAlcoholic}
                  isSolo={isSingleFilter && !showAlcoholic}
                />
              )}
            </div>
          )}
        </div>

        {/* Preserved mandatory responsibility notice */}
        <p className="feast-responsible-note" data-reveal>
          {foodAndDrinks.responsibleNote}
        </p>
      </div>
    </section>
  );
}
