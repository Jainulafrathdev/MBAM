import React, { useState, useEffect } from 'react';
import './App.css';

// Carousel Component
const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const images = [
    '/assets/IMG_2944.jpeg',
    '/assets/slide2.jpg',
    '/assets/slide3.jpg',
    // Add more image paths as needed
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel">
      <div className="carousel-inner" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {images.map((image, index) => (
          <div key={index} className="carousel-slide">
            <img src={image} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>
      
      <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
      <button className="carousel-btn next" onClick={nextSlide}>›</button>
      
      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentSlide === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

// Header Component
const Header = () => {
  return (
    <header className="site-header">
      <div className="brand">
        <img src="/assets/IMG_2944.jpeg" alt="MBAM logo" className="MBAM-logo" />
        <div className="brand-text">
          <span className="eyebrow">Muthupet Bayt Ul Mal Al Muslimin</span>
          <h1>MBAM</h1>
        </div>
      </div>

      <nav className="main-nav">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#involved">Get Involved</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#donate" className="donate-btn">Donate</a>
    </header>
  );
};

// Hero Component
const Hero = () => {
  return (
    <section className="hero">
      <Carousel />
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-tag">Serving Humanity with Integrity</span>
          <h2>Restoring dignity through compassion and action</h2>
          <p>
            MBAM supports vulnerable families with food aid, education,
            and sustainable community programs guided by Islamic values.
          </p>

          <div className="hero-actions">
            <a href="#donate" className="btn primary">Donate Now</a>
            <a href="#projects" className="btn outline">Our Work</a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Quran Section Component
const QuranSection = () => {
  const audioRef = React.useRef(null);

  // Autoplay audio when component mounts
  useEffect(() => {
    if (audioRef.current) {
      // Try to autoplay (may be blocked by browser policies)
      audioRef.current.play().catch(error => {
        console.log('Autoplay prevented:', error);
        // Autoplay was prevented, user needs to interact first
      });
    }
  }, []);

  return (
    <section className="quran-section">
      <div className="quran-box">
        <p className="quran-label">Reflection from the Qur'an</p>

        <p className="quran-arabic">
          مَثَلُ الَّذِیْنَ یُنْفِقُوْنَ اَمْوَالَهُمْ فِیْ سَبِیْلِ اللّٰهِ كَمَثَلِ حَبَّةٍ اَنْۢبَتَتْ سَبْعَ سَنَابِلَ فِیْ كُلِّ سُنْۢبُلَةٍ مِّائَةُ حَبَّةٍ ؕ وَاللّٰهُ یُضٰعِفُ لِمَنْ یَّشَآءُ ؕ وَاللّٰهُ وَاسِعٌ عَلِیْمٌ
        </p>

        <p className="quran-tamil">
          "(நபியே!) அல்லாஹ்வுடைய பாதையில் தங்கள் பொருள்களைச் செலவு செய்கிறவர்களுடைய (பொருள்களின்) உதாரணம், ஒரு வித்தின் உதாரணத்தை ஒத்திருக்கிறது. அ(ந்த வித்)து ஏழு கதிர்களைத் தந்தது. ஒவ்வொரு கதிரிலும் நூறு வித்துக்கள் (ஆக, எழுநூறு வித்துக்கள் அந்த ஒரு வித்திலிருந்து) உற்பத்தியாயின. அல்லாஹ், தான் விரும்பியவர்களுக்கு (இதை மேலும்,) இரட்டிப்பாக்குகிறான். ஏனெனில், அல்லாஹ் (வழங்குவதில்) மிக விசாலமானவன், நன்கறிந்தவன்"
        </p>

        <p className="quran-translation">
          "The example of those who spend their wealth in the cause of Allah is that of a grain that sprouts into seven ears, each bearing one hundred grains. And Allah multiplies ˹the reward even more˺ to whoever He wills. For Allah is All-Bountiful, All-Knowing"
          <span>— Qur'an 2:261</span>
        </p>

        <audio ref={audioRef} controls autoPlay preload="auto">
          <source src={`${process.env.PUBLIC_URL}/assets/quran-261.mp3`} type="audio/mpeg" />
          <source src="./public/assets/quran-261.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
    </section>
  );
};

// Mission Component
const Mission = () => {
  return (
    <section id="about" className="content-section">
      <div className="section-header">
        <span>Our Mission</span>
        <h3>Charity that creates lasting impact</h3>
      </div>
      <p className="section-text">
        We channel generosity into meaningful programs that uplift families,
        strengthen communities, and protect dignity. Transparency and trust
        guide every initiative we undertake.
      </p>
    </section>
  );
};

// Projects Component
const Projects = () => {
  const projects = [
    {
      title: "Food Assistance",
      description: "Providing essential food supplies to families facing hardship."
    },
    {
      title: "Education Support",
      description: "Scholarships and learning resources for children and youth."
    },
    {
      title: "Community Care",
      description: "Emergency relief and long-term development programs."
    }
  ];

  return (
    <section id="projects" className="content-section light">
      <div className="section-header">
        <span>Our Work</span>
        <h3>How we help communities</h3>
      </div>

      <div className="cards">
        {projects.map((project, index) => (
          <article key={index}>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

// Donate Section Component
const DonateSection = () => {
  return (
    <section id="donate" className="donate-section">
      <h3>Your generosity changes lives</h3>
      <p>Every contribution helps us reach those who need support most.</p>
      <a href="#" className="btn primary large">Donate Securely</a>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="site-footer">
      <p>© {year} MBAM · All rights reserved</p>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <QuranSection />
      <Mission />
      <Projects />
      <DonateSection />
      <Footer />
    </div>
  );
}

export default App;