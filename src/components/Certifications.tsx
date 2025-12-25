import { Award, CheckCircle } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      name: 'HashiCorp Certified: Terraform Associate',
      issuer: 'HashiCorp',
      badge: 'Terraform',
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'Cloud Native Computing Foundation',
      badge: 'CKA',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Microsoft Azure Fundamentals',
      issuer: 'Microsoft',
      badge: 'AZ-900',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      name: 'Azure Security Technologies',
      issuer: 'Microsoft',
      badge: 'AZ-500',
      color: 'from-sky-500 to-sky-600'
    },
    {
      name: 'MCSA: Windows Server 2012',
      issuer: 'Microsoft',
      badge: 'MCSA',
      color: 'from-teal-500 to-teal-600'
    },
    {
      name: 'MCSA: Office 365',
      issuer: 'Microsoft',
      badge: 'O365',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      name: 'VMware Certified Associate',
      issuer: 'VMware',
      badge: 'VCA-DCV',
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'ITIL Foundation',
      issuer: 'AXELOS',
      badge: 'ITIL',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <section id="certifications" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">
              Industry-recognized credentials demonstrating expertise and commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className={`inline-block px-3 py-1 bg-gradient-to-r ${cert.color} text-white text-xs font-bold rounded-full mb-3`}>
                  {cert.badge}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 min-h-[3rem]">
                  {cert.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>{cert.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
