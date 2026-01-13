
import React from 'react';
import Navbar from './components/Navbar';
import ChatAssistant from './components/ChatAssistant';
import { FACULTY_DATA, LAB_DATA, STATS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-x-hidden">
      <Navbar />
      <ChatAssistant />

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-indigo-200/20 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-purple-200/20 blur-[120px] rounded-full -z-10"></div>
        
        <div className="container mx-auto px-6 text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Admissions Open 2024-25</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1]">
              Architecting the <span className="gradient-text">Future</span> of Technology
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              Join the Computer Science & Engineering department at Kampli. Empowering students with cutting-edge research, hands-on learning, and global career opportunities.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="#activities" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:scale-105 transition-transform flex items-center gap-2">
                Explore Curriculum
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#contact" className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-slate-50 transition-colors">
                Contact Office
              </a>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <img src="https://picsum.photos/seed/college/800/600" alt="CSE Campus Life" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
            </div>
            {/* Stats Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden sm:block">
              <div className="text-3xl font-bold text-indigo-600">92%</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Vision & Mission</h2>
            <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600">Our guiding principles focused on academic excellence and holistic development.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">To be a globally recognized center of excellence in computer science education and research, fostering innovation and socially responsible solutions.</p>
            </div>
            <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center text-white mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed">Providing transformative education through innovative pedagogy, hands-on learning, and industry collaborations to prepare future leaders.</p>
            </div>
            <div className="p-10 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04c0 4.833 1.89 9.13 4.983 12.23a11.954 11.954 0 0010.87 0c3.093-3.1 4.984-7.397 4.984-12.23z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Core Values</h3>
              <p className="text-slate-600 leading-relaxed">Integrity, innovation, and inclusivity are the pillars that guide our academic and professional endeavors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-16 bg-indigo-600 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center text-white">
              <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm font-semibold opacity-70 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold mb-4">Distinguished Faculty</h2>
              <p className="text-slate-600">Our faculty members are world-class researchers and industry experts dedicated to mentorship.</p>
            </div>
            <a href="#" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View All Faculty 
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FACULTY_DATA.map((faculty) => (
              <div key={faculty.id} className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200 group hover:-translate-y-2 transition-transform">
                <div className="h-64 bg-slate-100 relative overflow-hidden">
                  <img src={`https://picsum.photos/seed/${faculty.id}/400/500`} alt={faculty.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <div>
                      <h4 className="text-white font-bold text-lg leading-tight">{faculty.name}</h4>
                      <p className="text-white/70 text-sm">{faculty.designation}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {faculty.expertise.map(exp => (
                      <span key={exp} className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded font-bold uppercase">{exp}</span>
                    ))}
                  </div>
                  <a href={`mailto:${faculty.email}`} className="block text-center w-full py-3 rounded-xl bg-slate-50 text-slate-900 font-bold hover:bg-indigo-600 hover:text-white transition-all">
                    Contact Prof.
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Labs Section */}
      <section id="labs" className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Laboratory Facilities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">State-of-the-art infrastructure designed to bridge the gap between theory and industry application.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {LAB_DATA.map(lab => (
              <div key={lab.id} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 hover:border-indigo-500 transition-colors">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{lab.name}</h3>
                    <div className="flex items-center gap-2 text-indigo-400 text-sm font-bold uppercase tracking-widest">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {lab.area}
                    </div>
                  </div>
                  <div className="bg-indigo-600/20 text-indigo-400 px-4 py-2 rounded-full text-xs font-bold border border-indigo-600/30">
                    In-charge: {lab.inCharge}
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Equipment Overview</h5>
                    <div className="flex flex-wrap gap-2">
                      {lab.equipment.map(e => <span key={e} className="bg-white/10 px-3 py-1 rounded-lg text-sm">{e}</span>)}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Courses Supported</h5>
                    <div className="flex flex-wrap gap-2">
                      {lab.courses.map(c => <span key={c} className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm font-bold">{c}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="pt-24 pb-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <span className="text-xl font-bold tracking-tight">CSE KAMPLI</span>
              </a>
              <p className="text-slate-500 leading-relaxed">
                Empowering the next generation of engineers through excellence in technical education and research.
              </p>
              <div className="flex gap-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-current mask-social" style={{WebkitMaskImage: `url(https://simpleicons.org/icons/${social}.svg)`, maskImage: `url(https://simpleicons.org/icons/${social}.svg)`}}></div>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#home" className="text-slate-500 hover:text-indigo-600 transition-colors">Home</a></li>
                <li><a href="#faculty" className="text-slate-500 hover:text-indigo-600 transition-colors">Faculty Directory</a></li>
                <li><a href="#labs" className="text-slate-500 hover:text-indigo-600 transition-colors">Lab Facilities</a></li>
                <li><a href="#activities" className="text-slate-500 hover:text-indigo-600 transition-colors">Student Activities</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>CSE Dept, Kampli Campus, Karnataka - 583132</span>
                </li>
                <li className="flex gap-3 text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>info@csedepartment.edu</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Newsletter</h4>
              <p className="text-sm text-slate-500 mb-4">Subscribe for latest department updates and events.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="bg-slate-50 border-none rounded-xl px-4 py-3 flex-1 focus:ring-2 focus:ring-indigo-500" />
                <button className="bg-indigo-600 text-white p-3 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-100 text-center text-slate-400 text-sm font-bold uppercase tracking-widest">
            © 2024 CSE Dept Kampli. Built for Innovation.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
