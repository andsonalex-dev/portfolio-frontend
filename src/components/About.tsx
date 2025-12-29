'use client';

import { motion } from 'framer-motion';
import { Code2, Database, Globe, Server } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';

const About = () => {
  const profile = useProfile();
  
  const skills = [
    {
      category: 'Frontend',
      icon: <Globe className="w-8 h-8" />,
      technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
    },
    {
      category: 'Backend',
      icon: <Code2 className="w-8 h-8" />,
      technologies: ['PHP', 'Laravel', 'Zend', 'Symfony', 'Python', 'C#'],
    },
    {
      category: 'Database',
      icon: <Database className="w-8 h-8" />,
      technologies: ['MySQL', 'PostgreSQL', 'SQL Server'],
    },
    {
      category: 'DevOps & Tools',
      icon: <Server className="w-8 h-8" />,
      technologies: ['Docker', 'Git', 'APIs REST', 'SOLID', 'TDD'],
    },
  ];

  const formatDate = (date: string) => {
    if (date === 'Present') return 'Presente';
    const [year, month] = date.split('-');
    return `${month}/${year}`;
  };

  const experience = profile.experience.map(exp => ({
    title: exp.role,
    company: exp.company,
    period: `${formatDate(exp.startDate)} - ${formatDate(exp.endDate)}`,
    description: exp.description ? exp.description.join(' • ') : '',
  }));

  const education = profile.education.map(edu => ({
    degree: edu.degree,
    institution: edu.institution,
    period: `${edu.startDate} - ${edu.endDate}`,
  }));

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Sobre Mim
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            {profile.personal.summary}
          </p>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Habilidades Técnicas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-blue-600 mb-4">{skill.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {skill.category}
                </h4>
                <ul className="space-y-2">
                  {skill.technologies.map((tech) => (
                    <li key={tech} className="text-gray-600 text-sm">
                      • {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Experiência Profissional
            </h3>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="text-xl font-bold text-gray-900 mb-1">
                    {exp.title}
                  </h4>
                  <p className="text-blue-600 font-medium mb-2">
                    {exp.company}
                  </p>
                  <p className="text-gray-500 text-sm mb-3">{exp.period}</p>
                  <p className="text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Formação Acadêmica
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="text-xl font-bold text-gray-900 mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-blue-600 font-medium mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-gray-500 text-sm">{edu.period}</p>
                </div>
              ))}
            </div>

            {/* Download Resume */}
            <div className="mt-8">
              <a
                href="/curriculo.pdf"
                download
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Download Currículo (PDF)
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
