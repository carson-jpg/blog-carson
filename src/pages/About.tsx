import React from 'react';
import { MapPin, Code, Camera, Coffee, Award, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
const About = () => {
  const skills = [
    'JavaScript & TypeScript',
    'React & Next.js',
    'Node.js & Express',
    'Python & Django',
    'Travel Photography',
    'Content Writing',
    'Digital Marketing',
    'Mindfulness Practices'
  ];

  const timeline = [
    {
      year: '2025',
      title: 'Intermediate Full Stack Developer',
      company: 'Tech Innovators Inc.',
      description: 'Leading development of cutting-edge web applications and mentoring junior developers.'
    },
    {
      year: '2022',
      title: 'Started BlogSpace',
      company: 'Personal Project',
      description: 'Launched my personal blog to share insights on technology, travel, and personal growth.'
    },
    {
      year: '2021',
      title: 'Frontend Developer',
      company: 'Digital Solutions Co.',
      description: 'Specialized in React development and user experience optimization.'
    },
    {
      year: '2026',
      title: 'Computer Programming',
      company: 'Borabu Technical Institute',
      description: 'Graduated with honors, focused on web technologies and software engineering.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <img
              src="/Blog.jpg"
              alt="Meshack Isava Carson"
              className="w-32 h-32 rounded-full mx-auto mb-8 border-4 border-white/20"
            />
            <h1 className="blog-title text-4xl md:text-5xl mb-6">
              Hi, I'm Meshack Isava Carson
            </h1>
            <p className="blog-subtitle text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              A passionate developer, adventurous traveler, and storyteller sharing insights from the intersection of technology and life experiences.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span>Eldoret $ Kitale</span>
              </div>
              <div className="flex items-center">
                <Code className="h-4 w-4 mr-2" />
                <span>2+ Years Coding</span>
              </div>
              <div className="flex items-center">
                <Camera className="h-4 w-4 mr-2" />
                <span>20+ Countries Visited</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Story Section */}
        <section className="py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-semibold text-text-primary mb-8 text-center">
              My Story
            </h2>
            <div className="prose prose-lg max-w-none text-text-secondary space-y-6">
              <p>
                My journey began with a simple curiosity about how websites work. What started as tinkering with HTML and CSS in high school evolved into a deep passion for creating digital experiences that make a difference.
              </p>
              <p>
                Over the years, I've had the privilege of working with amazing teams, building products that serve millions of users, and continuously learning from the ever-evolving tech landscape. But technology is just one part of my story.
              </p>
              <p>
                My love for travel has taken me across continents, each journey teaching me valuable lessons about adaptability, cultural understanding, and the universal human experiences that connect us all. These adventures fuel my creativity and provide fresh perspectives that I bring to both my code and my writing.
              </p>
              <p>
                Through BlogSpace, I share not just technical tutorials, but the complete picture of a life lived at the intersection of technology and adventure. Whether it's debugging code or navigating foreign cities, I believe every challenge is an opportunity to grow and share knowledge with others.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16">
          <h2 className="font-serif text-3xl font-semibold text-text-primary mb-12 text-center">
            My Journey
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-8">
                  <div className="md:w-24 flex-shrink-0">
                    <span className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.year}
                    </span>
                  </div>
                  <div className="bg-card rounded-lg p-6 shadow-card flex-1">
                    <h3 className="font-semibold text-lg text-text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-primary font-medium mb-2">{item.company}</p>
                    <p className="text-text-secondary">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 bg-accent rounded-2xl">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="font-serif text-3xl font-semibold text-text-primary mb-12 text-center">
              Skills & Interests
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg p-4 text-center shadow-card hover:shadow-hover transition-shadow"
                >
                  <span className="text-text-primary font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fun Facts Section */}
        <section className="py-16">
          <h2 className="font-serif text-3xl font-semibold text-text-primary mb-12 text-center">
            Fun Facts About Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Coffee className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">Coffee Enthusiast</h3>
              <p className="text-text-secondary">I've tried coffee from over 15 different countries and still searching for the perfect brew.</p>
            </div>
            <div className="text-center">
              <Award className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">Hackathon Winner</h3>
              <p className="text-text-secondary">Won first place in 3 different hackathons, including a sustainability-focused innovation challenge.</p>
            </div>
            <div className="text-center">
              <Heart className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">Volunteer Coder</h3>
              <p className="text-text-secondary">I dedicate time to teaching coding to underrepresented communities and building websites for nonprofits.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-semibold text-text-primary mb-6">
              Let's Connect
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              I love connecting with fellow developers, travelers, and curious minds. Feel free to reach out if you want to discuss technology, share travel stories, or just say hello!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/contact">Get In Touch</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/blog">Read My Posts</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;