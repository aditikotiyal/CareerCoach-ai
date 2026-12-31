import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-10">
          Explore Career Fields
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <Card
            title="Technology"
            description="Explore careers in software development, AI and data science."
          />

          <Card
            title="Healthcare"
            description="Discover opportunities in medicine and healthcare."
          />

          <Card
            title="Business"
            description="Explore management, finance and marketing careers."
          />

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;