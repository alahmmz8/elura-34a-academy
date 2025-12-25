import { useState } from 'react';
import { Route } from 'wouter';
import SimpleBuyButton from './components/SimpleBuyButton';

import './App.css';

// Import images
import heroBg from './assets/hero-security-bg.jpg';
import academyBg from './assets/academy-training-bg.jpg';
import bookBg from './assets/book-knowledge-bg.jpg';

function App() {
  return (
    <>

      <Route path="/" component={MainSite} />
    </>
  );
}

function MainSite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="app" dir="rtl">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">IT Elura 34a Akademy</div>
            <button 
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><a href="#hero" onClick={() => setIsMenuOpen(false)}>الرئيسية</a></li>
              <li><a href="#services" onClick={() => setIsMenuOpen(false)}>خدماتنا</a></li>
              <li><a href="#book" onClick={() => setIsMenuOpen(false)}>الكتاب</a></li>
              <li><a href="#academy" onClick={() => setIsMenuOpen(false)}>الأكاديمية</a></li>
              <li><a href="#shop" onClick={() => setIsMenuOpen(false)}>المتجر</a></li>
              <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>تواصل معنا</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section" style={{backgroundImage: `url(${heroBg})`}}>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">أكاديمية IT Elura 34a: التدريب والنجاح في مجال الأمن</h1>
            <p className="hero-subtitle">الخيار الأول للتدريب الاحترافي على Sachkunde §34a باللغة العربية.</p>
            <p className="hero-description">نقدم تدريباً شاملاً ومبسطاً يضمن لك الفهم الحقيقي للمادة والنجاح بدرجات عالية في امتحان غرفة التجارة والصناعة (IHK).</p>
            <a href="#book" className="cta-button">ابدأ رحلة النجاح الآن</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <h2 className="section-title">خدماتنا</h2>
          <p className="section-subtitle">نقدم مجموعة شاملة من الخدمات</p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🎓</div>
              <h3>دورات تدريبية</h3>
              <p>برامج تدريبية شاملة معتمدة من IHK</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📚</div>
              <h3>مواد تعليمية</h3>
              <p>كتب ومراجع باللغة العربية</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>اختبارات تجريبية</h3>
              <p>تدرب على أسئلة الامتحان الحقيقية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="why-us-section">
        <div className="container">
          <h2 className="section-title">لماذا IT Elura 34a Akademy؟</h2>
          <p className="section-subtitle">الثقة، الاحترافية، والنجاح هو وعدنا</p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>المنهجية الأسهل</h3>
              <p>شرح مبسط يضمن الفهم العميق للمادة من أول مرة.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>النجاح المضمون</h3>
              <p>تدريب يركز على النقاط الأساسية لضمان النجاح بدرجات عالية.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>الاحترافية والجودة</h3>
              <p>محتوى عالي الجودة ومصمم من قبل خبراء في المجال.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>الدعم المستمر</h3>
              <p>فريق دعم جاهز للإجابة على جميع استفساراتك.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Book Section */}
      <section id="book" className="book-section" style={{backgroundImage: `url(${bookBg})`}}>
        <div className="section-overlay"></div>
        <div className="container">
          <div className="book-content">
            <h2 className="section-title">كتاب Sachkunde §34a (IHK) باللغة العربية</h2>
            <p className="section-subtitle">دليل شامل ومبسط لضمان نجاحك من أول مرة</p>
            <p className="book-description">
              كتابنا هو خلاصة خبرة، مصمم بأسلوب سهل جداً واحترافي ومنظم. يركز على الفهم الحقيقي للمادة، وليس الحفظ فقط، 
              مما يجعلك مستعداً تماماً لامتحان IHK.
            </p>
            <ul className="book-features">
              <li><span className="checkmark">✓</span> شرح مبسط ومفصل باللغة العربية</li>
              <li><span className="checkmark">✓</span> تغطية كاملة لجميع فصول Sachkunde §34a</li>
              <li><span className="checkmark">✓</span> أمثلة عملية وتمارين تطبيقية</li>
              <li><span className="checkmark">✓</span> ضمان الفهم والنجاح بدرجات عالية</li>
            </ul>
            <SimpleBuyButton productId={1} />
          </div>
        </div>
      </section>

      {/* Academy Section */}
      <section id="academy" className="academy-section" style={{backgroundImage: `url(${academyBg})`}}>
        <div className="section-overlay"></div>
        <div className="container">
          <div className="academy-content">
            <h2 className="section-title">الأكاديمية التعليمية</h2>
            <p className="section-subtitle">تدريب احترافي متقدم في مجال الأمن</p>
            <p className="academy-description">
              توفر أكاديميتنا دورات تدريبية متقدمة في الأمن والحماية، بدءاً من الأساسيات وصولاً إلى التخصصات المتقدمة. 
              انضم إلينا لتصبح محترفاً مطلوباً في سوق العمل.
            </p>
            <ul className="academy-features">
              <li><span className="checkmark">✓</span> دورات متخصصة في الأمن والحماية</li>
              <li><span className="checkmark">✓</span> مدربون خبراء ومعتمدون</li>
              <li><span className="checkmark">✓</span> شهادات معترف بها دولياً</li>
              <li><span className="checkmark">✓</span> تدريب عملي ومحاكاة للمواقف الحقيقية</li>
            </ul>
            <button className="cta-button">الدخول إلى الأكاديمية</button>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="shop-section">
        <div className="container">
          <h2 className="section-title">متجر IT Elura</h2>
          <p className="section-subtitle">أدواتك للنجاح في مجال الأمن</p>
          <p className="shop-description">
            تصفح متجرنا للحصول على أحدث الكتب، الدورات الرقمية، وملفات PDF المتخصصة في تدريب الأمن و§34a.
          </p>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-icon">📖</div>
              <h3>كتاب Sachkunde §34a</h3>
              <p>دليل شامل باللغة العربية - السعر الأساسي 100€ خصم 50% للسنة الأولى (50€)</p>
              <div className="product-pricing">
                <span className="original-price">€100</span>
                <span className="product-price">€50</span>
                <span className="price-badge">OFF 50%</span>
              </div>
              <button className="buy-button">اشتر الآن</button>
            </div>
            <div className="product-card">
              <div className="product-icon">🎓</div>
              <h3>أسئلة امتحانات</h3>
              <p>أسئلة قريبة من الامتحان الجديد مع شرح مفصل</p>
              <div className="product-pricing">
                <span className="product-price">€49.99</span>
              </div>
              <button className="buy-button">اشتر الآن</button>
            </div>
            <div className="product-card">
              <div className="product-icon">⚡</div>
              <h3>ملفات PDF للمراجعة السريعة</h3>
              <p>ملفات مبتكرة للتحميل</p>
              <div className="product-pricing">
                <span className="product-price">€9.99</span>
              </div>
              <button className="buy-button">اشتر الآن</button>
            </div>
            <div className="product-card">
              <div className="product-icon">🛡️</div>
              <h3>معدات تدريب احترافية</h3>
              <p>معدات تدريب احترافية</p>
              <div className="product-pricing">
                <span className="product-price">€79.99</span>
              </div>
              <button className="buy-button">اشتر الآن</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">تواصل معنا</h2>
          <p className="section-subtitle">نحن هنا لخدمتك والإجابة على استفساراتك</p>
          
          <div className="contact-info">
            <div className="info-card">
              <h3>معلومات التواصل</h3>
              <div className="info-item">
                <strong>البريد الإلكتروني:</strong>
                <p>elura.sicherheit@gmail.com</p>
              </div>
              <div className="info-item">
                <strong>رقم الهاتف:</strong>
                <p>+4917682129469</p>
              </div>
              <div className="info-item">
                <strong>العنوان:</strong>
                <p>Unstruststrasse 13, 06122 Halle Saale, Deutschland</p>
              </div>
            </div>
          </div>

          <div className="contact-methods">
            <h3>تواصل معنا مباشرة</h3>
            <div className="methods-grid">
              <a href="https://wa.me/4917682129469" className="contact-method" target="_blank" rel="noopener noreferrer">
                <span className="method-icon">💬</span>
                <span>WhatsApp</span>
              </a>
              <a href="mailto:elura.sicherheit@gmail.com" className="contact-method">
                <span className="method-icon">📧</span>
                <span>البريد الإلكتروني</span>
              </a>
              <a href="tel:+4917682129469" className="contact-method">
                <span className="method-icon">📞</span>
                <span>الهاتف</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 IT Elura 34a Akademy. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
