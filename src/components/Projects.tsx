import { Rocket, TrendingDown, Clock, Users, Shield } from 'lucide-react';

export default function Projects() {
  const achievements = [
    {
      icon: TrendingDown,
      title: 'Cloud Cost Optimization',
      description: 'Spearheaded cost-saving initiatives that reduced AWS/Azure/GCP costs annually through rightsizing, reserved instances, and serverless migration',
      impact: 'Significant annual savings',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Rocket,
      title: 'Zero-Downtime Deployments',
      description: 'Deployed .NET Microservices into IIS Server using Azure DevOps with zero downtime, implementing blue-green and canary deployment strategies',
      impact: '100% uptime maintained',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Clock,
      title: 'Incident Response Improvement',
      description: 'Developed centralized logging and monitoring solution using ELK Stack, Grafana and Prometheus',
      impact: '50% faster incident response',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Shield,
      title: 'Security Automation',
      description: 'Automated security compliance checks and integrated vulnerability scanning into CI/CD pipelines, ensuring adherence to industry standards',
      impact: 'Enhanced security posture',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Users,
      title: 'Team Leadership & Mentoring',
      description: 'Led and mentored DevOps teams, conducted training sessions for junior engineers, fostering a culture of continuous learning and collaboration',
      impact: 'Improved team productivity',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const projects = [
    {
      title: 'Multi-Cloud Migration',
      description: 'Migrated on-premises services to Google Cloud Platform (GCP), ensuring minimal downtime, improved scalability, and cost optimization',
      technologies: ['GCP', 'Terraform', 'Cloud Deployment Manager', 'GKE', 'Cloud Functions']
    },
    {
      title: 'Infrastructure Automation',
      description: 'Automated resource tagging and cleanup workflows using Ansible and Terraform, eliminating orphaned storage and idle VMs',
      technologies: ['Terraform', 'Ansible', 'Python', 'Boto3', 'Azure SDK']
    },
    {
      title: 'CI/CD Pipeline Modernization',
      description: 'Automated CI/CD pipelines using Azure DevOps, GitHub, and Bitbucket, enhancing deployment speed and reliability',
      technologies: ['Azure DevOps', 'Jenkins', 'GitLab CI/CD', 'Docker', 'Kubernetes']
    },
    {
      title: 'Monitoring & Observability',
      description: 'Implemented comprehensive monitoring using Prometheus, Grafana, ELK Stack, and Splunk for real-time analytics and actionable insights',
      technologies: ['Prometheus', 'Grafana', 'ELK', 'Splunk', 'Dynatrace']
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Projects & Achievements
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">
              Delivering measurable impact through innovation and expertise
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Key Achievements</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center mb-4`}>
                    <achievement.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h4>
                  <p className="text-gray-600 mb-3 text-sm leading-relaxed">{achievement.description}</p>
                  <div className={`inline-block px-3 py-1 bg-gradient-to-r ${achievement.color} text-white text-xs font-semibold rounded-full`}>
                    {achievement.impact}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Notable Projects</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
                >
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
