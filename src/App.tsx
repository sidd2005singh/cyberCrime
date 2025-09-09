import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { RegisterComplaint } from './pages/RegisterComplaint';
import { TrackComplaint } from './pages/TrackComplaint';
import { ReportSuspect } from './pages/ReportSuspect';
import { CyberVolunteers } from './pages/CyberVolunteers';
import { LearningCorner } from './pages/LearningCorner';
import { Chatbot } from './pages/Chatbot';
import { ParallaxBackground } from './components/ParallaxBackground';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden">
        <ParallaxBackground />
        <div className="relative z-10">
          <Header />
          <main className="min-h-screen pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/register-complaint" element={<RegisterComplaint />} />
              <Route path="/track-complaint" element={<TrackComplaint />} />
              <Route path="/report-suspect" element={<ReportSuspect />} />
              <Route path="/cyber-volunteers" element={<CyberVolunteers />} />
              <Route path="/learning-corner" element={<LearningCorner />} />
              <Route path="/chatbot" element={<Chatbot />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;