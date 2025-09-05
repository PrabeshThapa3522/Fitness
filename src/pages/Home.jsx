import Hero from "../components/Hero";
import Memberships from "../components/Memberships";
import Classes from "../components/Classes";
import Process from "../components/Process";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import ServiceAreas from "../components/ServicesAreas";
import FAQS from "../components/FAQS";
import ContactForm from "./Contact";

const Home = () => (
  <>
    <Hero />
    <Memberships />
    <Classes />
    <Process />
    <Gallery />
    <Testimonials />
    <ServiceAreas />
    <FAQS />
    <ContactForm />
  </>
);

export default Home;
