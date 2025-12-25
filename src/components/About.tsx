import { CheckCircle, Target, Zap, Shield } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Target,
      title: 'Cloud Migration Expert',
      description: 'Successfully migrated on-premises services to AWS, Azure, and GCP with minimal downtime and improved scalability'
    },
    {
      icon: Zap,
      title: 'Automation Specialist',
      description: 'Automated infrastructure provisioning using Terraform and Ansible, reducing manual effort by 70%'
    },
    {
      icon: Shield,
      title: 'Security Focused',
      description: 'Implemented secure access controls, vulnerability scanning, and compliance checks across CI/CD pipelines'
    }
  ];

  const achievements = [
    'Spearheaded cost-saving initiatives reducing cloud costs annually through rightsizing and serverless migration',
    'Automated resource tagging and cleanup workflows, eliminating orphaned storage and idle VMs',
    'Deployed .NET Microservices with zero downtime using Azure DevOps',
    'Led and mentored DevOps teams, driving CI/CD best practices adoption',
    'Developed centralized logging and monitoring solution improving incident response time by 50%'
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I am a dynamic IT professional with <span className="font-semibold text-blue-600">10 years of experience</span> in information technology,
              including <span className="font-semibold text-blue-600">8+ years specializing in DevOps engineering</span>, with expertise in AWS, Azure, and GCP.
              I have a proven track record in on-premises and cloud solution implementation, CI/CD pipeline development, infrastructure automation,
              and application lifecycle management.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Adept at collaborating with cross-functional teams to deliver scalable, secure, and high-performance systems.
              Seeking senior-level assignments in cloud architecture, infrastructure automation, and DevOps excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {highlights.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Achievements</h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{achievement}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
