import React, { useState, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import ScrollProgress from './components/ScrollProgress';
import VideoStory from './components/VideoStory';
import Introduction from './components/Introduction';
import Services from './components/Services';
import Treatments from './components/Treatments';
import DoctorSection from './components/DoctorSection';
import HealthcareJourney from './components/HealthcareJourney';
import AppointmentSection from './components/AppointmentSection';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isReady, setIsReady] = useState(false);

  // We let the VideoStory component signal when it's ready, 
  // since that handles the complex canvas/video preparation.
  const handleReady = () => {
    setIsReady(true);
    // Refresh ScrollTrigger after DOM updates and images/videos load
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  };

  useLayoutEffect(() => {
    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      <AnimatedBackground />
      {!isReady && <LoadingScreen onReady={() => {}} />}
      
      <Header />
      <ScrollProgress />
      
      <main>
        {/* VideoStory handles its own readiness, so we pass handleReady to it */}
        <VideoStory onReady={handleReady} />
        
        <Introduction />
        <Services />
        <Treatments />
        <DoctorSection />
        <HealthcareJourney />
        <AppointmentSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
