import React from 'react';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import WhyPeopleLove from './components/sections/WhyPeopleLove';
import MochaExperience from './components/sections/MochaExperience';
import BestSellers from './components/sections/BestSellers';
import DayAtMocha from './components/sections/DayAtMocha';
import WeekendVibes from './components/sections/WeekendVibes';
import DessertShowcase from './components/sections/DessertShowcase';
import Occasions from './components/sections/Occasions';
import InstagramGallery from './components/sections/InstagramGallery';
import Testimonials from './components/sections/Testimonials';
import SignatureDrinks from './components/sections/SignatureDrinks';
import FinalCTA from './components/sections/FinalCTA';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <Menu />
      <WhyPeopleLove />
      <MochaExperience />
      <BestSellers />
      <DayAtMocha />
      <WeekendVibes />
      <DessertShowcase />
      <Occasions />
      <InstagramGallery />
      <Testimonials />
      <SignatureDrinks />
      <About />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
