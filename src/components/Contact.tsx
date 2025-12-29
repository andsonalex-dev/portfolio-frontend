'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';

const Contact = () => {
  const profile = useProfile();
  
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: profile.personal.contact.email,
      link: `mailto:${profile.personal.contact.email}`,
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telefone',
      value: profile.personal.contact.phone,
      link: `tel:+55${profile.personal.contact.phone.replace(/\D/g, '')}`,
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      title: 'LinkedIn',
      value: profile.personal.contact.linkedin.replace('https://', '').replace('www.', ''),
      link: profile.personal.contact.linkedin,
    },
    {
      icon: <Github className="w-6 h-6" />,
      title: 'GitHub',
      value: 'github.com/andsonalex-dev',
      link: 'https://github.com/andsonalex-dev',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Entre em Contato
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Conecte-se comigo através dos canais abaixo. Estou sempre aberto a novas oportunidades e projetos!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contactInfo.map((info, index) => (
            <motion.a
              key={index}
              href={info.link}
              target={info.link.startsWith('http') ? '_blank' : undefined}
              rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-6 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 group"
            >
              <div className="text-blue-600 mb-3 group-hover:text-blue-700 transition-colors">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {info.title}
              </h3>
              <p className="text-gray-600 group-hover:text-blue-600 transition-colors text-sm break-words">
                {info.value}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
