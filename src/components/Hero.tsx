'use client';

import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProfile } from '@/hooks/useProfile';

const Hero = () => {
  const profile = useProfile();
  const firstName = profile.personal.name.split(' ')[0];
  
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Olá, me chamo <span className="text-blue-600">{firstName}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6">
            Full Stack Developer
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            {profile.personal.summary_resume}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="#contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Entre em Contato
            </a>
            <a
              href="#projects"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium border-2 border-blue-600"
            >
              Ver Projetos
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/andsonalex-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              <Github size={28} />
            </a>
            <a
              href={profile.personal.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              <Linkedin size={28} />
            </a>
            <a
              href={`mailto:${profile.personal.contact.email}`}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              <Mail size={28} />
            </a>
            <a
              href="/curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              <FileText size={28} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
