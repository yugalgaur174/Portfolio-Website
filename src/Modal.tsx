type Props = {
  active?: string | null
  onClose: () => void
}

const HomeModal = ({ onClose }: { onClose: () => void }) => (
  <div className="modal-content" style={{ maxWidth: '1200px', padding: '2rem' }}>
    <button onClick={onClose} className="close-btn">✕</button>
    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
      <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0', background: 'linear-gradient(135deg, #64ffda 0%, #bb86fc 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Hello, My Name is YUGAL GAUR
      </h1>
      <div style={{ fontSize: '1.2rem', color: '#cbd5e1', lineHeight: '1.8' }}>
        Welcome to my interactive 3D portfolio! 🚂<br/>
        <strong style={{ color: '#64ffda' }}>Ex-Amazon - Software Development Engineer Intern</strong><br/>
        4th year Computer Science and Engineering @ VIT Chennai <br/> CGPA: <strong style={{ color: '#64ffda' }}>9.00</strong><br/>
        
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem', fontSize: '1rem' }}>
          <div>🏆 <strong style={{ color: '#bb86fc' }}>700+</strong> DSA Problems</div>
          <div>📄 <strong style={{ color: '#bb86fc' }}>Research Published:</strong><br/>
            <a href="https://www.iraj.in/journal/journal_file/journal_pdf/12-1065-174912164939-44.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
              "Enhanced Real Estate Price Predictions Through Advanced Data Analytics" (IJAECS)
            </a>
          </div>
          <div>🥇 <strong style={{ color: '#bb86fc' }}>Hackathon Finalist:</strong><br/>
            BU x Berkeley SkyDeck 2025 (Top 12 across Asia)<br/>
            <a href="https://drive.google.com/file/d/1nm49eCuwFKIq3qumucMtpYERd70VHI4d/view?usp=drive_link" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
              <strong>View Certificate</strong>
            </a>
          </div>
        </div>
        
        
        <div style={{ marginTop: '1.5rem', fontSize: '1rem', display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="https://yugalgaur174.github.io/Portfolio-Website/" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            🌐 <strong>Portfolio</strong>
          </a>
          <a href="https://linkedin.com/in/yugalgaur/" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            💼 <strong>LinkedIn</strong>
          </a>
          <a href="https://github.com/yugalgaur174" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            💻 <strong>GitHub</strong>
          </a>
          <a href="https://leetcode.com/u/yugalgaur174/" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
            🧩 <strong>LeetCode</strong>
          </a>
          <a href="https://codeforces.com/profile/yugalgaur" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
            ⚡ <strong>Codeforces</strong>
          </a>
          <a href="https://www.codechef.com/users/yugalgaur" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
            🍳 <strong>CodeChef</strong>
          </a><br/>
          This railway journey represents my professional path - explore each station!
        </div>
      </div>
    </div>
  </div>
)

const AboutModal = ({ onClose }: { onClose: () => void }) => (
  <div className="modal-content" style={{ maxWidth: '1400px', padding: '2rem' }}>
    <button onClick={onClose} className="close-btn">✕</button>
    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem', color: '#64ffda' }}>About Me</h2>
    
    {/* Top 3 Cards */}
    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
      {/* Education Card */}
      <div className="info-card">
        <h3>🎓 Education</h3>
        <p><strong>VIT Chennai</strong> (Sept 2022 – June 2026)<br/>B.Tech Computer Science<br/>CGPA: <span style={{color: '#64ffda'}}>9.00/10.0</span><br/><br/><strong>Kendriya Vidyalaya, Bhopal</strong><br/>Class X: <span style={{color: '#bb86fc'}}>93.8%</span> | Class XII: <span style={{color: '#bb86fc'}}>87%</span></p>
      </div>
      
      {/* Technical Skills Card */}
      <div className="info-card">
        <h3>💻 Technical Skills</h3>
        <p><strong>Languages:</strong> C++, Java, Python, SQL<br/><strong>Web:</strong> HTML, CSS, JavaScript, TypeScript, React, Node.js<br/><strong>Tools:</strong> Git, Docker, AWS, Firebase, TensorFlow<br/><strong>Tech:</strong> IoT, Arduino, GPT-3.0, WebSocket</p>
      </div>
      
      {/* Achievements Card */}
      <div className="info-card">
        <h3>🏆 Key Achievements</h3>
        <p>• <strong>
          <a href="https://leetcode.com/u/yugalgaur174/" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            700+ DSA Problems Solved
          </a>
        </strong><br/>
        • <strong>
          <a href="https://www.iraj.in/journal/journal_file/journal_pdf/12-1065-174912164939-44.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            Research Publication (IJAECS)
          </a>
        </strong><br/>
        • <strong>
          <a href="https://drive.google.com/file/d/1nm49eCuwFKIq3qumucMtpYERd70VHI4d/view?usp=drive_link" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            BU x Berkeley Hackathon Finalist
          </a>
        </strong><br/>
        • <strong>
          <a href="https://drive.google.com/file/d/1_7mXfMrNHz-EoNUuilhNCE85P9cxPDFq/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
            EricssonEdge Academia Program Top 500 and Certified in 5G, IoT, AI/ML
          </a>
        </strong><br/></p>
      </div>
    </div>
    
    {/* Bottom Long Card */}
    <div className="info-card" style={{ width: '100%' }}>
      <h3>🚀 What Drives Me</h3>
      <p>I'm passionate about creating scalable solutions that make real impact. From improving Kindle sync for millions of users at Amazon to developing AI-powered platforms, I thrive on solving complex technical challenges while leading teams to success. My experience spans large-scale system design, AI/ML integration, and team leadership. Known for my adaptability, strong communication skills, and enthusiasm for continuous learning, I'm eager to tackle new challenges in the tech industry.</p>
    </div>
  </div>
)

const ExperienceModal = ({ onClose }: { onClose: () => void }) => (
  <div className="modal-content" style={{ maxWidth: '1400px', padding: '2rem' }}>
    <button onClick={onClose} className="close-btn">✕</button>
    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem', color: '#64ffda' }}>Professional Experience</h2>
    
    {/* Top 2 Cards */}
    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
      {/* Amazon SDE Intern Card */}
      <div className="info-card" style={{ flex: 1 }}>
        <h3>💼 <a href="https://drive.google.com/file/d/1ulXfxypIRnU-eL6iufWlF22xOksCXubd/view?usp=drive_link" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
          Software Development Engineer Intern
        </a></h3>
        <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>Amazon | Chennai | July 2025 – Dec 2025</h4>
        <p>• Improved Kindle sync reliability for <strong style={{color: '#64ffda'}}>73% of global eBook readers</strong><br/>• Designed HLD/LLD and developed client-side sync components<br/>• Built AI-powered chatbot with AWS & WebSocket<br/>• Reduced manual effort by <strong style={{color: '#64ffda'}}>30%</strong><br/>• Managed CI/CD pipelines using Jira and SIM-t<br/><br/>
        <a href="https://drive.google.com/file/d/1ulXfxypIRnU-eL6iufWlF22xOksCXubd/view?usp=drive_link" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none', fontSize: '0.9rem' }}>
          📄 <strong>View Internship Letter</strong>
        </a></p>
      </div>
      
      {/* Backend Engineer Card */}
      <div className="info-card" style={{ flex: 1 }}>
        <h3>💻 <a href="https://drive.google.com/file/d/1Kxsk559AsPRaQRoGrf0yRXvZx0EX8OxS/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
          Associate Backend Engineer Intern
        </a></h3>
        <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>AN Brothers E-Learning | June 2024 – July 2024</h4>
        <p>• Optimized data retrieval, reduced latency by <strong style={{color: '#64ffda'}}>10%</strong><br/>• Revamped REST API endpoints (Node.js, MongoDB)<br/>• Reduced database query times by <strong style={{color: '#64ffda'}}>30%</strong><br/>• Enabled support for <strong style={{color: '#64ffda'}}>50,000+</strong> concurrent users<br/><br/>
        <a href="https://drive.google.com/file/d/1Kxsk559AsPRaQRoGrf0yRXvZx0EX8OxS/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none', fontSize: '0.9rem' }}>
          📄 <strong>View Internship Certificate</strong>
        </a></p>
      </div>
    </div>
    
    {/* Bottom Leadership Card */}
    <div className="info-card" style={{ width: '100%' }}>
      <h3>� Special Rocketry Team Manager @Enthalpy, VIT Chennai | Dec 2023 – Feb 2025</h3>
      <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', marginTop: '1rem' }}>
        <div><strong style={{color: '#64ffda'}}>50%</strong><br/>Faster Project Timelines</div>
        <div><strong style={{color: '#bb86fc'}}>Cross-functional</strong><br/>Team Leadership</div>
        <div><strong style={{color: '#64ffda'}}>Quality-driven</strong><br/>Execution</div>
        <div><strong style={{color: '#bb86fc'}}>Technical</strong><br/>Guidance & Mentoring</div>
      </div>
    </div>
  </div>
)

const ProjectsModal = ({ onClose }: { onClose: () => void }) => (
  <div className="modal-content" style={{ maxWidth: '1400px', padding: '2rem' }}>
    <button onClick={onClose} className="close-btn">✕</button>
    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem', color: '#64ffda' }}>Featured Projects</h2>
    
    {/* Top 2 Cards */}
    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
      {/* Real Estate Project */}
      <div className="info-card" style={{ flex: 1 }}>
        <h3>🏠 Next-Gen Real Estate System</h3>
        <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>April 2024 – May 2025</h4>
        <p><strong>Tech:</strong> MERN, TensorFlow, AWS, GPT-3.0 Turbo<br/>• AI-powered property valuation & market trends<br/>• Increased engagement by <strong style={{color: '#64ffda'}}>25%</strong><br/>• Elevated retention by <strong style={{color: '#64ffda'}}>20%</strong> via personalization<br/>• Scalable real-time data processing</p>
      </div>
      
      {/* Parking System */}
      <div className="info-card" style={{ flex: 1 }}>
        <h3>🚗 Smart Car Parking System</h3>
        <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>Jan 2024 – April 2024</h4>
        <p><strong>Tech:</strong> Flutter, Google Maps API, Arduino, IoT<br/>• Cross-platform mobile app development<br/>• Streamlined operations by <strong style={{color: '#64ffda'}}>30%</strong><br/>• Improved parking accuracy by <strong style={{color: '#64ffda'}}>40%</strong><br/>• Real-time navigation & automation</p>
      </div>
    </div>
    
    {/* Middle 2 Cards */}
    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
      {/* Environmental Monitoring */}
      <div className="info-card" style={{ flex: 1 }}>
        <h3>🌊 HydroAether Sentinel</h3>
        <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>Sept 2023 – Oct 2023</h4>
        <p><strong>Tech:</strong> HTML, CSS, JavaScript, IoT, Arduino<br/>• IoT-based water & air monitoring<br/>• Improved user interaction by <strong style={{color: '#64ffda'}}>20%</strong><br/>• Real-time data visualization<br/>• Responsive environmental tracking</p>
      </div>
      
      {/* Movie Recommendation */}
      <div className="info-card" style={{ flex: 1 }}>
        <h3>🎬 Movie Recommendation System</h3>
        <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>May 2024 – June 2024</h4>
        <p><strong>Tech:</strong> Python, NLP, Machine Learning<br/>• Achieved <strong style={{color: '#64ffda'}}>95% accuracy</strong> with cosine similarity<br/>• NLP techniques for content filtering<br/>• Interactive discovery interface<br/>• Optimized recommendation engine</p>
      </div>
    </div>
    
    {/* Bottom Portfolio Project Card */}
    <div className="info-card" style={{ width: '100%', marginBottom: '2rem' }}>
      <h3>🚂 Interactive 3D Portfolio Website</h3>
      <h4 style={{ color: '#bb86fc', margin: '0.5rem 0' }}>December 2025</h4>
      <p><strong>Tech:</strong> React, Three.js, TypeScript, GSAP, Vite<br/>
      • Built immersive 3D railway journey representing professional path<br/>
      • Implemented realistic bullet train with physics-based movement along serpentine track<br/>
      • Created <strong style={{color: '#64ffda'}}>5 interactive stations</strong> with card-based modal layouts<br/>
      • Designed desert environment with mountains, cacti, and dynamic lighting<br/>
      • Added zoom controls, reset functionality, and responsive design<br/>
      • Showcases technical skills through innovative 3D web development</p>
    </div>
    
    <div style={{ textAlign: 'center', fontSize: '1.1rem' }}>
      <a href="https://github.com/yugalgaur174" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
        💻 <strong>View All Projects on GitHub</strong>
      </a>
    </div>
  </div>
)

const ContactModal = ({ onClose }: { onClose: () => void }) => (
  <div className="modal-content" style={{ maxWidth: '1400px', padding: '2rem' }}>
    <button onClick={onClose} className="close-btn">✕</button>
    <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem', color: '#64ffda' }}>Let's Connect!</h2>
    
    {/* Top 3 Cards */}
    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
      {/* Contact Info Card */}
      <div className="info-card">
        <h3>📞 Contact Info</h3>
        <p><strong style={{ color: '#64ffda' }}>Phone:</strong><br/>
        <a href="tel:+918305442661" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          +91 8305442661
        </a><br/><br/>
        <strong style={{ color: '#64ffda' }}>Email:</strong><br/>
        <a href="mailto:yugalgaur174@gmail.com" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          yugalgaur174@gmail.com
        </a><br/>
        <a href="mailto:yugal.gaur2022@vitstudent.ac.in" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          yugal.gaur2022@vitstudent.ac.in
        </a></p>
      </div>
      
      {/* Online Presence Card */}
      <div className="info-card">
        <h3>🌐 Online Presence</h3>
        <p><strong style={{ color: '#bb86fc' }}>Portfolio:</strong><br/>
        <a href="https://yugalgaur174.github.io/Portfolio-Website/" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
          yugalgaur174.github.io/Portfolio-Website
        </a><br/>
        <strong style={{ color: '#bb86fc' }}>LinkedIn:</strong><br/>
        <a href="https://linkedin.com/in/yugalgaur/" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
          linkedin.com/in/yugalgaur
        </a><br/>
        <strong style={{ color: '#bb86fc' }}>Instagram:</strong><br/>
        <a href="https://instagram.com/yugalgaur" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda', textDecoration: 'none' }}>
          instagram.com/yugalgaur
        </a></p>
      </div>
      
      {/* Coding Profiles Card */}
      <div className="info-card">
        <h3>💻 Coding Profiles</h3>
        <p><strong style={{ color: '#64ffda' }}>GitHub:</strong><br/>
        <a href="https://github.com/yugalgaur174" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          github.com/yugalgaur174
        </a><br/>
        <strong style={{ color: '#64ffda' }}>LeetCode:</strong><br/>
        <a href="https://leetcode.com/u/yugalgaur174/" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          leetcode.com/u/yugalgaur174
        </a><br/>
        <strong style={{ color: '#64ffda' }}>Codeforces:</strong><br/>
        <a href="https://codeforces.com/profile/yugalgaur" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          codeforces.com/yugalgaur
        </a><br/>
        <strong style={{ color: '#64ffda' }}>CodeChef:</strong><br/>
        <a href="https://www.codechef.com/users/yugalgaur" target="_blank" rel="noopener noreferrer" style={{ color: '#bb86fc', textDecoration: 'none' }}>
          codechef.com/yugalgaur
        </a></p>
      </div>
    </div>
    
    {/* Bottom Long Card */}
    <div className="info-card" style={{ width: '100%' }}>
      <h3>🚀 Currently Available For</h3>
      <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', marginBottom: '1rem' }}>
        <div><strong style={{ color: '#64ffda' }}>Full-time</strong><br/>Software Engineering Roles</div>
        <div><strong style={{ color: '#bb86fc' }}>Freelance</strong><br/>Projects & Consultations</div>
        <div><strong style={{ color: '#64ffda' }}>Open Source</strong><br/>Collaborations</div>
        <div><strong style={{ color: '#bb86fc' }}>Technical</strong><br/>Mentoring & Guidance</div>
      </div>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        📍 <strong>Location:</strong> VIT Chennai, Tamil Nadu, India | 
        ⏱️ <strong>Response Time:</strong> Within 24 hours<br/>
        Let's build something amazing together! 🌟
      </p>
    </div>
  </div>
)

export default function Modal({ active, onClose }: Props) {
  if (!active) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        {active === 'Home' && <HomeModal onClose={onClose} />}
        {active === 'About' && <AboutModal onClose={onClose} />}
        {active === 'Experience' && <ExperienceModal onClose={onClose} />}
        {active === 'Projects' && <ProjectsModal onClose={onClose} />}
        {active === 'Contact' && <ContactModal onClose={onClose} />}
      </div>
      
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        }
        
        .modal-content {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #e2e8f0;
          border-radius: 16px;
          border: 1px solid rgba(148, 163, 184, 0.2);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
          position: relative;
          animation: slideUp 0.3s ease-out;
          max-height: 90vh;
          overflow-y: auto;
          overflow-x: hidden;
          width: 90vw;
          max-width: 1400px;
        }
        
        @media (max-width: 768px) {
          .modal-content {
            width: 95vw;
            max-width: none;
            padding: 1rem !important;
            margin: 1rem;
            max-height: 85vh;
            border-radius: 12px;
          }
          
          .modal-content h1 {
            font-size: 2rem !important;
            line-height: 1.2 !important;
          }
          
          .modal-content h2 {
            font-size: 1.8rem !important;
            margin-bottom: 1rem !important;
          }
          
          .modal-content h3 {
            font-size: 1.1rem !important;
          }
          
          .modal-content h4 {
            font-size: 0.9rem !important;
          }
          
          .modal-content p {
            font-size: 0.85rem !important;
            line-height: 1.4 !important;
          }
          
          /* Stack cards vertically on mobile */
          .modal-content > div > div[style*="display: flex"] {
            flex-direction: column !important;
            gap: 1rem !important;
          }
          
          .info-card {
            margin-bottom: 0.5rem !important;
          }
          
          /* Adjust home modal layout for mobile */
          .modal-content div[style*="gap: '2rem'"] {
            flex-direction: column !important;
            gap: 1rem !important;
            text-align: center !important;
          }
          
          .modal-content div[style*="gap: '1.5rem'"] {
            flex-direction: row !important;
            flex-wrap: wrap !important;
            gap: 0.5rem !important;
            justify-content: center !important;
          }
          
          .modal-content a {
            font-size: 0.8rem !important;
            padding: 0.3rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .modal-content {
            width: 98vw;
            padding: 0.75rem !important;
            margin: 0.5rem;
            max-height: 90vh;
          }
          
          .modal-content h1 {
            font-size: 1.5rem !important;
          }
          
          .modal-content h2 {
            font-size: 1.4rem !important;
          }
          
          .close-btn {
            width: 35px !important;
            height: 35px !important;
            font-size: 16px !important;
          }
          
          /* Force single column layout on very small screens */
          .modal-content div[style*="gap: '1.5rem'"] {
            flex-direction: column !important;
            gap: 0.5rem !important;
          }
        }
        
        .close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(148, 163, 184, 0.1);
          color: #94a3b8;
          border: none;
          border-radius: 8px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 18px;
          transition: all 0.2s ease;
          z-index: 10;
        }
        
        .close-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }
        
        .info-card {
          background: rgba(30, 41, 59, 0.5);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          flex: 1;
          backdrop-filter: blur(10px);
          transition: transform 0.2s ease;
          min-width: 0;
          word-wrap: break-word;
        }
        
        @media (max-width: 768px) {
          .info-card {
            padding: 1rem !important;
            border-radius: 8px;
            flex: none !important;
            width: 100% !important;
          }
        }
        
        @media (max-width: 480px) {
          .info-card {
            padding: 0.75rem !important;
          }
        }
        
        .info-card:hover {
          transform: translateY(-2px);
          border-color: rgba(100, 255, 218, 0.3);
        }
        
        .info-card h3 {
          margin: 0 0 1rem 0;
          color: #64ffda;
          font-size: 1.2rem;
        }
        
        .info-card h4 {
          margin: 0.5rem 0;
          font-size: 1rem;
        }
        
        .info-card p {
          margin: 0;
          line-height: 1.6;
          color: #cbd5e1;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  )
}
