import { GraduationCap, Users, Phone, Mail, MessageCircle, CheckCircle2 } from 'lucide-react';
import home from '../components/home.jpeg';
import logo from '../components/logo.jpeg';
interface LandingPageProps {
  onSelectRole: (role: 'student' | 'tutor') => void;
}

export default function LandingPage({ onSelectRole }: LandingPageProps) {
  const subjects = ['Maths', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Telugu','History', 'Social Studies', 'Computer Science', 'Economics', 'Accountancy', ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Hero Section with Background Image */}
      <div className="relative min-h-[85vh] flex flex-col">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src={home} 
            alt="Education Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-slate-50"></div>
        </div>

        {/* Brand Header */}
        <header className="relative z-20 p-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <img src={logo} alt="A&STutorials Logo" className="h-12 w-auto drop-shadow-md" />
            <span className="text-2xl font-bold tracking-tight text-white drop-shadow-lg">
              A&S<span className="text-blue-400">Tutorials</span>
            </span>
          </div>
        </header>

        {/* Main Hero Content */}
        <main className="relative z-10 flex-grow flex items-center justify-center p-4">
          <div className="max-w-5xl w-full text-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-xl leading-tight">
                Empowering Minds,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
                  Ensuring Success
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 drop-shadow-md font-medium leading-relaxed">
                Connect with the best home and online tutors in your city. Premium educational support tailored to your unique learning style.
              </p>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Student Card */}
                <button
                  onClick={() => onSelectRole('student')}
                  className="group bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 border-b-4 border-blue-600"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">I am a Student</h2>
                  <p className="text-slate-600 text-sm">Find expert tutors for personalized learning and academic excellence.</p>
                  <div className="mt-6 py-3 px-6 bg-blue-600 text-white rounded-xl font-bold tracking-wide shadow-lg shadow-blue-200">
                    Get Started
                  </div>
                </button>

                {/* Tutor Card */}
                <button
                  onClick={() => onSelectRole('tutor')}
                  className="group bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 border-b-4 border-teal-500"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                    <Users className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">I am a Tutor</h2>
                  <p className="text-slate-600 text-sm">Join our network of professional educators and grow your teaching career.</p>
                  <div className="mt-6 py-3 px-6 bg-teal-500 text-white rounded-xl font-bold tracking-wide shadow-lg shadow-teal-100">
                    Join Now
                  </div>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Clearer Description / About Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Why Choose <span className="text-blue-600">A&STutorials?</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We bridge the gap between curiosity and expertise. Whether you're struggling with complex calculus or looking to master a new language, our verified tutors provide the guidance you need to excel.
              </p>
              <ul className="space-y-4">
                {[
                  'Verified & Experienced Subject Experts',
                  'Flexible Home and Online Learning Options',
                  'Personalized One-on-One Attention',
                  'Regular Progress Tracking & Mock Tests'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-teal-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-100 rounded-[2.5rem] p-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
               <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h3>
               <p className="text-slate-600 italic leading-loose">
                 "To provide accessible, high-quality education to every student by connecting them with passionate educators who inspire lifelong learning and academic integrity."
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919010398905" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all active:scale-95 flex items-center justify-center group"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-3 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Need help? Chat with us!
        </span>
      </a>

      {/* Dark Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <img src={logo} alt="Logo" className="h-8 w-auto grayscale brightness-200" />
                <h3 className="text-xl font-bold text-white">A&STutorials</h3>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Your destination for quality learning. We connect expertise with curiosity to build a brighter future for every student.
              </p>
              <div className="flex flex-col gap-4">
                <a href="tel:+919010398905" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" /> <span className="text-sm">+91 90103 98905</span>
                </a>
                <a href="mailto:anstutorials050325@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" /> <span className="text-sm">anstutorials050325@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2">
              <h3 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Available Subjects</h3>
              <div className="flex flex-wrap gap-2">
                {subjects.map((s) => (
                  <span key={s} className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs hover:border-blue-500 hover:text-white transition-all cursor-default">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-1">
              <h3 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Quick Links</h3>
              <ul className="space-y-4 text-sm">
                <li><button onClick={() => onSelectRole('student')} className="hover:text-white transition-colors">Find a Tutor</button></li>
                <li><button onClick={() => onSelectRole('tutor')} className="hover:text-white transition-colors">Become a Teacher</button></li>
                <li><a href="#" className="hover:text-white transition-colors">About Our Process</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-slate-900 text-center text-slate-600 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} AnsTutorials • Designed for Educational Excellence
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}