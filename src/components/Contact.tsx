import { Mail, Phone, MapPin, Send, Linkedin } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'thotasrihari506@gmail.com',
      href: 'mailto:thotasrihari506@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-9676513600',
      href: 'tel:+919676513600'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Hyderabad, India',
      href: null
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: 'https://www.linkedin.com'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's Work Together
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-4"></div>
            <p className="text-xl text-blue-100">
              Available for consulting, freelance projects, and full-time opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                I'm currently available for DevOps consulting, cloud infrastructure projects, and senior engineering roles.
                Let's discuss how I can help transform your infrastructure and streamline your deployment processes.
              </p>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200 mb-1">{item.label}</div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white hover:text-blue-300 transition-colors font-medium"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-white font-medium">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Services Offered</h3>
              <ul className="space-y-4">
                {[
                  'Cloud Infrastructure Design & Migration',
                  'CI/CD Pipeline Implementation',
                  'DevOps Process Optimization',
                  'Infrastructure as Code (IaC)',
                  'Container Orchestration with Kubernetes',
                  'Monitoring & Observability Solutions',
                  'Security & Compliance Automation',
                  'Team Training & Mentoring'
                ].map((service, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Send className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span className="text-blue-100">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center">
            <a
              href="mailto:thotasrihari506@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all hover:-translate-y-1"
            >
              <Mail className="w-5 h-5" />
              Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
