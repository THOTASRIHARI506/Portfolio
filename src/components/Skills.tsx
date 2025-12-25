import { Cloud, Container, GitBranch, Activity, Network, Shield, Database, Code } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Cloud,
      title: 'Cloud Technologies',
      skills: ['AWS', 'Azure (IaaS/PaaS)', 'Google Cloud Platform (GCP)'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Container,
      title: 'Containerization',
      skills: ['Docker', 'Kubernetes', 'Helm', 'Istio', 'Azure Kubernetes Service (AKS)'],
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: GitBranch,
      title: 'CI/CD Tools',
      skills: ['Jenkins', 'Azure DevOps', 'GitLab CI/CD', 'Argo CD', 'Maven', 'Git/GitHub/GitLab'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Activity,
      title: 'Monitoring & Logging',
      skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Splunk', 'Dynatrace', 'Azure Monitor', 'Grafana Loki'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Code,
      title: 'Infrastructure as Code',
      skills: ['Terraform', 'Ansible', 'PowerShell', 'Python', 'YAML', 'Groovy', 'Shell Scripting'],
      color: 'from-sky-500 to-sky-600'
    },
    {
      icon: Network,
      title: 'Networking',
      skills: ['Load Balancer', 'Application Gateway', 'WAF', 'DNS', 'VPN', 'VPC'],
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      skills: ['Fortify (SAST/DAST)', 'Azure AD', 'RBAC', 'IAM', 'SOX Compliance', 'Vulnerability Scanning'],
      color: 'from-violet-500 to-violet-600'
    },
    {
      icon: Database,
      title: 'Databases & Servers',
      skills: ['MySQL', 'PostgreSQL', 'Redis', 'IIS', 'Apache Tomcat', 'Nginx', 'HTTPD'],
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive expertise across cloud platforms, DevOps tools, and modern infrastructure technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-white text-gray-700 rounded-lg text-sm font-medium border border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
