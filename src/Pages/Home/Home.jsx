import About from "../../Components/About/About";
import ContactUs from "../../Components/ContactUs/ContactUs";
import CustomerSection from "../../Components/CustomerSection/CustomerSection";
import HeroSection from "../../Components/HeroSection/HeroSection";
import ProjectsSection from "../../Components/ProjectsSection/ProjectsSection";

export default function Home() {
  return (
    <>
      {/* ================== HERO SECTION ================== */}
      <header
        className="bg-[url('/imgs/header_img.webp')] bg-cover bg-center h-screen "
        role="banner"
        aria-label="Hero section with main heading and introduction"
      >
        {/* Hero content */}
        <HeroSection />
      </header>
      {/* ================== END HERO SECTION ================== */}

      {/* ================== MAIN CONTENT ================== */}
      <main className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8" role="main">
        {/* ===== ABOUT SECTION ===== */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="py-16 scroll-mt-20"
        >
          <About />
        </section>
        {/* ===== END ABOUT SECTION ===== */}

        {/* ===== PROJECTS SECTION ===== */}
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="py-16 scroll-mt-20"
        >
          <ProjectsSection />
        </section>
        {/* ===== END PROJECTS SECTION ===== */}

        {/* ===== CUSTOMERS / TESTIMONIALS SECTION ===== */}
        <section
          id="customers"
          aria-labelledby="customers-title"
          className="py-16 scroll-mt-20"
        >
          <CustomerSection />
        </section>
        {/* ===== END CUSTOMERS / TESTIMONIALS ===== */}

        {/* ===== CONTACT US SECTION ===== */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="py-16 scroll-mt-20"
        >
          <ContactUs />
        </section>
        {/* ===== END CONTACT US ===== */}
      </main>
      {/* ================== END MAIN CONTENT ================== */}

    </>
  );
}
