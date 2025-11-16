import React from 'react';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark to-dark-lighter"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="card-gradient border border-primary/20 rounded-2xl p-8 hover:border-primary/40 transition-all duration-300">
              <h3 className="text-2xl font-semibold text-white mb-4">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm a passionate Full Stack Developer with a keen eye for design and a love for creating 
                seamless digital experiences. With expertise in modern web technologies, I transform ideas 
                into elegant, functional solutions.
              </p>
            </div>
            
            <div className="card-gradient border border-secondary/20 rounded-2xl p-8 hover:border-secondary/40 transition-all duration-300">
              <h3 className="text-2xl font-semibold text-white mb-4">What I Do</h3>
              <p className="text-gray-300 leading-relaxed">
                I specialize in building responsive web applications, crafting intuitive user interfaces, 
                and developing robust backend systems. My approach combines technical excellence with 
                creative problem-solving to deliver outstanding results.
              </p>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-primary opacity-20 blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border-4 border-primary/50 flex items-center justify-center backdrop-blur-sm">
                <div className="text-center">
                  <div className="text-6xl font-bold text-gradient mb-2">5+</div>
                  <div className="text-xl text-gray-300">Years of</div>
                  <div className="text-xl text-gray-300">Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: '50+', label: 'Projects Completed' },
            { number: '30+', label: 'Happy Clients' },
            { number: '15+', label: 'Technologies' },
            { number: '100%', label: 'Commitment' },
          ].map((stat, index) => (
            <div
              key={index}
              className="card-gradient border border-white/10 rounded-xl p-6 text-center hover:border-primary/40 hover:scale-105 transition-all duration-300"
            >
              <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
