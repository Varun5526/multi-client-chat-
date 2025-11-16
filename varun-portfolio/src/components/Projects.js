import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, secure payment processing, and an intuitive admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      gradient: 'from-primary to-secondary',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time data visualization, scheduling features, and multi-platform integration.',
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Chart.js'],
      gradient: 'from-secondary to-purple-600',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with drag-and-drop functionality, team collaboration features, and progress tracking.',
      technologies: ['Vue.js', 'Express', 'Firebase', 'Tailwind CSS'],
      gradient: 'from-purple-600 to-primary',
    },
    {
      title: 'AI Content Generator',
      description: 'AI-powered content creation platform that generates high-quality articles, social media posts, and marketing copy using advanced NLP.',
      technologies: ['React', 'Python', 'FastAPI', 'OpenAI'],
      gradient: 'from-primary to-blue-600',
    },
    {
      title: 'Real Estate Portal',
      description: 'Property listing platform with advanced search filters, virtual tours, mortgage calculator, and agent management system.',
      technologies: ['Next.js', 'Node.js', 'AWS', 'PostgreSQL'],
      gradient: 'from-blue-600 to-secondary',
    },
    {
      title: 'Fitness Tracking App',
      description: 'Mobile-responsive fitness application with workout plans, nutrition tracking, progress analytics, and social features.',
      technologies: ['React Native', 'Express', 'MongoDB', 'Redux'],
      gradient: 'from-secondary to-primary',
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark to-dark-lighter"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group card-gradient border border-white/10 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold text-white/20 group-hover:text-white/30 transition-all duration-300">
                    {index + 1}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <button className="flex-1 px-4 py-2 bg-gradient-primary text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
                    View Project
                  </button>
                  <button className="px-4 py-2 border border-primary text-primary text-sm font-semibold rounded-lg hover:bg-primary/10 transition-all duration-300">
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
