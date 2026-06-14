import { useState, useEffect } from "react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDayIndex, setActiveDayIndex] = useState<number | null>(null);

  // Determine current day for hours table highlight
  useEffect(() => {
    const day = new Date().getDay(); // 0 = Sunday, 1 = Monday, ... 6 = Saturday
    setActiveDayIndex(day);
  }, []);

  // Setup Scroll Reveal IntersectionObserver
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    revealElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      revealElements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleMobileNavLink = (targetId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  const activeDaysString = (dayNum: number): string => {
    return activeDayIndex === dayNum ? "hours-row active-day" : "hours-row";
  };

  return (
    <>
      {/* 2. NAVIGATION (sticky) */}
      <nav className="sticky-nav" id="main-nav">
        <div className="container-custom nav-container">
          <div className="nav-brand" id="nav-logo">
            <img 
              className="brand-logo" 
              src="https://i.ibb.co/wNKsb0zB/697792892-122103495975307820-439161171183652822-n.jpg" 
              alt="Logo Kidkar" 
              referrerPolicy="no-referrer"
              id="brand-logo-image"
            />
            <div className="brand-text">
              <span className="brand-name">KIDKAR</span>
              <span className="brand-sub">Warsztat Samochodowy · Naprawa Ciężarówek</span>
            </div>
          </div>

          <div className="nav-links" id="desktop-nav-links">
            <a href="#about" className="nav-link" id="nav-link-onas">O Nas</a>
            <a href="#services" className="nav-link" id="nav-link-uslugi">Usługi</a>
            <a href="#hours" className="nav-link" id="nav-link-godziny">Godziny</a>
            <a href="#reviews" className="nav-link" id="nav-link-opinie">Opinie</a>
            <a href="#contact" className="nav-link" id="nav-link-kontakt">Kontakt</a>
          </div>

          <a href="tel:507508303" className="nav-phone" id="nav-phone-link">
            <i className="fa-solid fa-phone" aria-hidden="true"></i> 507 508 303
          </a>

          {/* Hamburger toggle */}
          <button 
            className="mobile-nav-toggle" 
            onClick={toggleMobileMenu}
            aria-label="Otwórz menu"
            id="mobile-menu-burger"
          >
            &#8801;
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`} id="mobile-menu-overlay-container">
        <button 
          className="mobile-menu-close" 
          onClick={toggleMobileMenu}
          aria-label="Zamknij menu"
          id="mobile-menu-close-btn"
        >
          &times;
        </button>
        <div className="mobile-menu-links" id="mobile-menu-links-list">
          <a 
            href="#about" 
            className="mobile-menu-link" 
            onClick={() => handleMobileNavLink("about")}
            id="mobile-nav-link-onas"
          >
            O Nas
          </a>
          <a 
            href="#services" 
            className="mobile-menu-link" 
            onClick={() => handleMobileNavLink("services")}
            id="mobile-nav-link-uslugi"
          >
            Usługi
          </a>
          <a 
            href="#hours" 
            className="mobile-menu-link" 
            onClick={() => handleMobileNavLink("hours")}
            id="mobile-nav-link-godziny"
          >
            Godziny
          </a>
          <a 
            href="#reviews" 
            className="mobile-menu-link" 
            onClick={() => handleMobileNavLink("reviews")}
            id="mobile-nav-link-opinie"
          >
            Opinie
          </a>
          <a 
            href="#contact" 
            className="mobile-menu-link" 
            onClick={() => handleMobileNavLink("contact")}
            id="mobile-nav-link-kontakt"
          >
            Kontakt
          </a>
        </div>
      </div>

      {/* 3. HERO (full viewport height) */}
      <section className="hero-section" id="hero">
        {/* Backdrop transparent symbols */}
        <div className="hero-huge-kk" id="hero-backdrop-logo">KK</div>
        <div className="hero-vertical-info" id="hero-vertical-text">
          CIĘŻARÓWKI · NACZEPY · PRZYCZEPY · WINOWNO
        </div>

        <div className="container-custom">
          <div className="hero-content">
            <span className="section-label" id="hero-top-label">
              Winowno · Koziegłowy · Śląsk
            </span>
            <div className="hero-divider" id="hero-divider-bar"></div>
            
            <div className="hero-h1-stacked" id="hero-main-title">
              <h1>KIDKAR</h1>
              <h1 className="accent-line">CIĘŻARÓWKI</h1>
            </div>

            <p className="hero-sub" id="hero-subheading">
              Naprawa samochodów ciężarowych, naczep i przyczep. Szybko, rzetelnie, profesjonalnie.
            </p>

            <div className="hero-actions" id="hero-actions-container">
              <a href="tel:507508303" className="hero-cta" id="hero-cta-call">
                &rarr; Zadzwoń: 507 508 303
              </a>
              <a href="#hours" className="hero-secondary-link" id="hero-second-hours-link">
                &rarr; Godziny otwarcia
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section className="about-section section-padding" id="about">
        <div className="container-custom">
          <div className="grid-about">
            {/* Left description and details */}
            <div className="reveal" id="about-info-panel">
              <span className="section-label">01 &mdash;&mdash; O WARSZTACIE</span>
              <h2>Specjalista od ciężkiego transportu.</h2>
              
              <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "24px" }} id="about-text-content">
                <p>
                  Warsztat Kidkar w Winownie specjalizuje się wyłącznie w naprawie samochodów ciężarowych, naczep i przyczep. To nie jest zwykły warsztat samochodowy &mdash; to miejsce, gdzie ciężki sprzęt trafia w kompetentne ręce.
                </p>
                <p>
                  Działamy od poniedziałku do soboty, zapewniając szybką diagnozę i rzetelną naprawę. Każde zlecenie traktujemy poważnie &mdash; bo przestój ciężarówki to realne koszty dla klienta.
                </p>
              </div>

              {/* Three feature rows */}
              <div className="about-features" id="about-features-container">
                <div className="about-feature-row" id="feature-row-1">
                  <div className="feature-title">Ciężarówki</div>
                  <div className="feature-desc">naprawa samochodów ciężarowych wszelkich marek</div>
                </div>
                <div className="about-feature-row" id="feature-row-2">
                  <div className="feature-title">Naczepy i przyczepy</div>
                  <div className="feature-desc">kompleksowa obsługa zestawów transportowych</div>
                </div>
                <div className="about-feature-row" id="feature-row-3">
                  <div className="feature-title">Szybka realizacja</div>
                  <div className="feature-desc">minimalizujemy czas przestoju Twojego pojazdu</div>
                </div>
              </div>
            </div>

            {/* Right sidebar contact card */}
            <div className="reveal" id="about-sidebar-card">
              <div className="contact-card" id="contact-pulpit">
                <span className="card-label">ZADZWOŃ</span>
                <a href="tel:507508303" className="card-phone" id="card-phone-link">
                  507 508 303
                </a>
                <hr className="card-divider" />
                <div className="card-address" id="card-address-block">
                  <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>ul. Opolska 50, Winowno</p>
                  <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>42-350 Koziegłowy</p>
                </div>
                
                <div className="card-testimonial" id="mini-testimonial">
                  <p className="testimonial-quote">
                    &bdquo;Pełen profesjonalizm. Szybka i rzetelna naprawa.&rdquo;
                  </p>
                  <span className="testimonial-author">&mdash; opinia klienta</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section className="services-section section-padding" id="services">
        <div className="container-custom">
          <div className="reveal" id="services-header-panel">
            <span className="section-label">02 &mdash;&mdash; ZAKRES USŁUG</span>
            <h2>Co naprawiamy</h2>
          </div>

          <div className="services-list" id="services-rows-list">
            {/* Row 1 */}
            <div className="service-row reveal" style={{ transitionDelay: "50ms" }} id="service-item-1">
              <div className="service-number">01</div>
              <div className="service-name">Naprawa silników</div>
              <div className="service-description">
                diagnostyka i naprawa układów napędowych ciężarówek
              </div>
            </div>

            {/* Row 2 */}
            <div className="service-row reveal" style={{ transitionDelay: "100ms" }} id="service-item-2">
              <div className="service-number">02</div>
              <div className="service-name">Układ hamulcowy</div>
              <div className="service-description">
                tarcze, klocki, bębny, siłowniki &mdash; pełna obsługa
              </div>
            </div>

            {/* Row 3 */}
            <div className="service-row reveal" style={{ transitionDelay: "150ms" }} id="service-item-3">
              <div className="service-number">03</div>
              <div className="service-name">Zawieszenie i osie</div>
              <div className="service-description">
                naprawa i regulacja osi naczep i przyczep
              </div>
            </div>

            {/* Row 4 */}
            <div className="service-row reveal" style={{ transitionDelay: "200ms" }} id="service-item-4">
              <div className="service-number">04</div>
              <div className="service-name">Układ pneumatyczny</div>
              <div className="service-description">
                naprawa instalacji pneumatycznych zestawów
              </div>
            </div>

            {/* Row 5 */}
            <div className="service-row reveal" style={{ transitionDelay: "250ms" }} id="service-item-5">
              <div className="service-number">05</div>
              <div className="service-name">Elektryka pojazdowa</div>
              <div className="service-description">
                diagnostyka i naprawa instalacji elektrycznej
              </div>
            </div>

            {/* Row 6 */}
            <div className="service-row reveal" style={{ transitionDelay: "300ms" }} id="service-item-6">
              <div className="service-number">06</div>
              <div className="service-name">Naczepy i przyczepy</div>
              <div className="service-description">
                kompleksowa naprawa konstrukcji i podzespołów
              </div>
            </div>

            {/* Row 7 */}
            <div className="service-row reveal" style={{ transitionDelay: "350ms" }} id="service-item-7">
              <div className="service-number">07</div>
              <div className="service-name">Przeglądy techniczne</div>
              <div className="service-description">
                przygotowanie do przeglądu rejestracyjnego
              </div>
            </div>
          </div>

          {/* Call strip */}
          <div className="bottom-strip reveal" id="services-bottom-strip-cta">
            <div className="strip-left">Przestój ciężarówki kosztuje &mdash; działamy szybko.</div>
            <a href="tel:507508303" className="strip-right" id="strip-call-btn">
              &rarr; 507 508 303
            </a>
          </div>
        </div>
      </section>

      {/* 6. HOURS SECTION */}
      <section className="hours-section section-padding" id="hours">
        <div className="container-custom" style={{ textAlign: "center" }}>
          <div className="reveal" id="hours-header-panel" style={{ display: "inline-block", textAlign: "left", width: "100%" }}>
            <span className="section-label">03 &mdash;&mdash; GODZINY OTWARCIA</span>
            <h2>Kiedy działamy</h2>
          </div>

          <div className="hours-wrapper reveal" id="hours-table-wrapper">
            <div className="hours-header" id="hours-table-header">GODZINY PRACY</div>
            <div className="hours-schedule-table" id="hours-table" role="table" aria-label="Harmonogram godzin">
              
              {/* Mon */}
              <div className={`${activeDaysString(1)}`} id="hours-row-1">
                <span className="hours-day">Poniedziałek</span>
                <span className="hours-time">07:00 &ndash; 16:00</span>
              </div>

              {/* Tue */}
              <div className={`${activeDaysString(2)}`} id="hours-row-2">
                <span className="hours-day">Wtorek</span>
                <span className="hours-time">07:00 &ndash; 16:00</span>
              </div>

              {/* Wed */}
              <div className={`${activeDaysString(3)}`} id="hours-row-3">
                <span className="hours-day">Środa</span>
                <span className="hours-time">07:00 &ndash; 16:00</span>
              </div>

              {/* Thu */}
              <div className={`${activeDaysString(4)}`} id="hours-row-4">
                <span className="hours-day">Czwartek</span>
                <span className="hours-time">07:00 &ndash; 16:00</span>
              </div>

              {/* Fri */}
              <div className={`${activeDaysString(5)}`} id="hours-row-5">
                <span className="hours-day">Piątek</span>
                <span className="hours-time">07:00 &ndash; 16:00</span>
              </div>

              {/* Sat */}
              <div className={`${activeDaysString(6)} weekend-sat`} id="hours-row-6">
                <span className="hours-day">Sobota</span>
                <span className="hours-time">07:00 &ndash; 13:00</span>
              </div>

              {/* Sun */}
              <div className={`${activeDaysString(0)} closed-day`} id="hours-row-0">
                <span className="hours-day">Niedziela</span>
                <span className="hours-time">ZAMKNIĘTE</span>
              </div>

            </div>
          </div>

          <div className="hours-footer-text reveal" id="hours-footer-notice">
            Awaria w trasie? Zadzwoń &mdash; postaramy się pomóc jak najszybciej.
          </div>
        </div>
      </section>

      {/* 7. REVIEW SECTION */}
      <section className="review-section section-padding" id="reviews">
        <div className="container-custom">
          <div className="reveal" id="reviews-header-panel">
            <span className="section-label">04 &mdash;&mdash; OPINIE</span>
            <h2>Co mówią klienci</h2>
          </div>

          <div className="review-display reveal" id="single-review-quote">
            <span className="quote-decor">&ldquo;</span>
            <p className="review-text">
              Pełen profesjonalizm!! Szybka i rzetelna naprawa !!
            </p>
            <hr className="review-divider" />
            
            <div className="review-meta">
              <span className="review-author">&mdash; Zadowolony Klient</span>
              <span className="review-rating" aria-label="Pięć gwiazdek">★★★★★</span>
            </div>
          </div>

          <div className="review-link-wrapper reveal" id="external-reviews-link-block">
            <a 
              href="https://www.facebook.com/profile.php?id=61589234620344&sk=reviews" 
              className="review-external-link"
              target="_blank" 
              rel="noopener noreferrer"
              id="fb-reviews-external"
            >
              Więcej opinii na Facebooku &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section className="contact-section section-padding" id="contact">
        <div className="container-custom">
          <div className="reveal" id="contact-header-panel">
            <span className="section-label">05 &mdash;&mdash; KONTAKT</span>
          </div>

          <div className="grid-contact">
            {/* Left side info */}
            <div className="reveal" id="contact-left-details">
              <h2>Znajdź nas</h2>
              <p className="contact-left-desc">
                Warsztat Kidkar mieści się przy ul. Opolskiej 50 w Winownie koło Koziegłów. Działamy na terenie Śląska i przyjmujemy pojazdy ciężarowe bez wcześniejszego umawiania się.
              </p>

              <div className="contact-rows" id="contact-values-table">
                {/* Telefon */}
                <div className="contact-item-row" id="contact-value-phone">
                  <span className="contact-item-label">TELEFON</span>
                  <div className="contact-item-value">
                    <a href="tel:507508303" className="phone-link">507 508 303</a>
                  </div>
                </div>

                {/* Adres */}
                <div className="contact-item-row" id="contact-value-address">
                  <span className="contact-item-label">ADRES</span>
                  <div className="contact-item-value">
                    ul. Opolska 50, Winowno, 42-350 Koziegłowy
                  </div>
                </div>

                {/* Facebook */}
                <div className="contact-item-row" id="contact-value-facebook">
                  <span className="contact-item-label">FACEBOOK</span>
                  <div className="contact-item-value">
                    <a 
                      href="https://www.facebook.com/profile.php?id=61589234620344" 
                      className="accent-links"
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Kidkar na Facebooku &rarr;
                    </a>
                  </div>
                </div>

                {/* Opinie link */}
                <div className="contact-item-row" id="contact-value-reviews">
                  <span className="contact-item-label">OPINIE</span>
                  <div className="contact-item-value">
                    <a 
                      href="https://www.facebook.com/profile.php?id=61589234620344&sk=reviews" 
                      className="neutral-links"
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Zobacz opinie &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side google map */}
            <div className="reveal" id="google-maps-container">
              <div className="map-container" id="maps-wrapper">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2535.5950400823494!2d19.16983661260207!3d50.5417033806701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47172e9d6fa21213%3A0xdab3fdfb40d87b9e!2sOpolska%2050%2C%2042-350%20Winowno!5e0!3m2!1spl!2spl!4v1781423638521!5m2!1spl!2spl" 
                  width="100%" 
                  height="376" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map showing Warsztat Kidkar location"
                  id="google-maps-iframe-widget"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="footer-section" id="footer">
        <div className="container-custom footer-container">
          <div className="footer-logo" id="footer-logo-brand">KIDKAR</div>
          <div className="footer-details" id="footer-center-tag">
            Naprawa Ciężarówek · Naczep · Przyczep · Winowno
          </div>
          <div className="footer-copy" id="footer-copyright-date">© 2026</div>
        </div>
      </footer>
    </>
  );
}
