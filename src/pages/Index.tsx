import Hero from "../components/Hero";
import SchoolStats from "../components/SchoolStats";
import Announcements from "../components/Announcements";
import UpcomingEvents from "../components/UpcomingEvents";
import AboutSchool from "../components/AboutSchool";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <SchoolStats />
      <Announcements />
      <UpcomingEvents />
      <AboutSchool />
      <Footer />
    </div>
  );
};

export default Index;
