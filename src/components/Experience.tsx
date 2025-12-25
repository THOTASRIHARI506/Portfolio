import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'Realpage',
      role: 'Senior DevOps Engineer - III',
      location: 'Hyderabad, India',
      period: 'May 2023 - Present',
      project: 'Realpage',
      highlights: [
        'Automated CI/CD pipelines using Azure DevOps, GitHub, and Bitbucket',
        'Developed Ansible, Terraform and PowerShell scripts for infrastructure automation',
        'Integrated SAST, DAST, and SCA security scans into CI/CD workflows',
        'Collaborated with audit team to ensure SOX compliance governance',
        'Developed Python scripts reducing manual infrastructure provisioning effort by 70%',
        'Led and mentored DevOps teams, driving CI/CD best practices adoption',
        'Migrated on-premises services to GCP with minimal downtime',
        'Automated infrastructure provisioning using Terraform and Google Cloud Deployment Manager'
      ],
      technologies: ['Azure DevOps', 'AWS', 'GCP', 'Terraform', 'Ansible', 'Python', 'Kubernetes', 'Jenkins', 'Docker']
    },
    {
      company: 'Value Momentum',
      role: 'Tech Lead',
      location: 'Hyderabad, India',
      period: 'February 2020 - March 2023',
      project: 'Equitas Bank',
      highlights: [
        'Implemented Continuous Integration environment using Jenkins',
        'Configured CI/CD model for enterprise changes',
        'Built and maintained highly available AWS cloud infrastructure',
        'Designed VPC service for hybrid cloud connectivity',
        'Integrated SonarQube for code quality analysis',
        'Migrated legacy applications to Microsoft Azure Cloud PaaS',
        'Built and deployed Docker containers for microservices architecture',
        'Prepared Root Cause Analysis documents for repeated issues'
      ],
      technologies: ['GitLab', 'GitHub', 'Maven', 'Azure DevOps', 'Jenkins', 'Docker', 'Kubernetes', 'ELK', 'Grafana', 'Dynatrace']
    },
    {
      company: 'PrimeSoft IP Solutions',
      role: 'Senior Support Engineer',
      location: 'Hyderabad, India',
      period: 'March 2017 - October 2019',
      project: 'Geico Insurance',
      highlights: [
        'Worked as Azure Admin, managing users and ADO licenses',
        'Migrated build/deployment plans in Azure',
        'Troubleshot build and deployment issues',
        'Performed health checks for VMs in Nutanix Cluster',
        'Managed VMware clusters across QA, Development and Production',
        'Worked on VMware Update Manager for host upgrades',
        'Configured High Availability and Distributed Resource Scheduler'
      ],
      technologies: ['Azure', 'Nutanix', 'VMware', 'ESXi', 'Azure DevOps']
    },
    {
      company: 'Tata Consultancy Services',
      role: 'System Analyst',
      location: 'Hyderabad, India',
      period: 'September 2014 - September 2016',
      project: 'Medifast',
      highlights: [
        'Monitored Virtual Desktops through VMware View Admin',
        'Created Automated Pools through Linked Clones',
        'Implemented Active Directory in Windows Server environments',
        'Managed DNS, DHCP, and Remote administration',
        'Performed network troubleshooting for optimum performance',
        'Created and managed virtual machines with guest operating systems'
      ],
      technologies: ['VMware View', 'Windows Server', 'Active Directory', 'DNS', 'DHCP']
    }
  ];

  return (
    <section id="experience" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">
              10 years of excellence in IT infrastructure and DevOps engineering
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'}`}>
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>

                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{exp.company}</h3>
                        <p className="text-lg font-semibold text-blue-600 mt-1">{exp.role}</p>
                        <p className="text-sm text-gray-500 mt-1">{exp.project}</p>
                      </div>
                      <Briefcase className="w-8 h-8 text-blue-500 flex-shrink-0" />
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span>{exp.location}</span>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.highlights.slice(0, 5).map((highlight, hIndex) => (
                        <li key={hIndex} className="text-gray-700 text-sm flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
