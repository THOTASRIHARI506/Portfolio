import { Cloud, Server, GitBranch, Mail, MapPin, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Available for Consulting</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-400">
            Srihari Thota
          </h1>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm font-medium border border-white/20">
              Sr. DevOps Engineer
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm font-medium border border-white/20">
              CloudOps Engineer
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm font-medium border border-white/20">
              SRE
            </span>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm font-medium border border-white/20">
              Release Engineer
            </span>
          </div>

          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            10 years of IT experience with 8+ years specializing in DevOps engineering across AWS, Azure, and GCP.
            Delivering scalable, secure, and high-performance cloud infrastructure solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/10">
              <Cloud className="w-5 h-5 text-blue-400" />
              <div className="text-left">
                <div className="text-2xl font-bold">10+</div>
                <div className="text-sm text-blue-200">Years Experience</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/10">
              <Server className="w-5 h-5 text-cyan-400" />
              <div className="text-left">
                <div className="text-2xl font-bold">8+</div>
                <div className="text-sm text-blue-200">Years DevOps</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/10">
              <GitBranch className="w-5 h-5 text-teal-400" />
              <div className="text-left">
                <div className="text-2xl font-bold">8+</div>
                <div className="text-sm text-blue-200">Certifications</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-100">
            <a href="mailto:thotasrihari506@gmail.com" className="flex items-center gap-2 hover:text-blue-300 transition-colors">
              <Mail className="w-4 h-4" />
              thotasrihari506@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +91-9676513600
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Hyderabad, India
            </span>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all hover:-translate-y-1"
            >
              Get In Touch
            </a>
            <a
              href="#experience"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-lg font-semibold border border-white/20 hover:bg-white/20 transition-all"
            >
              View Experience
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
