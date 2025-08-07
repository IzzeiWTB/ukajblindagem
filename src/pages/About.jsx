import React from 'react';
import { Shield, Target, Users, Award, Clock, CheckCircle } from 'lucide-react';
import technicalServiceImage from '../assets/images/technical-service.jpg';
import modernWorkshopImage from '../assets/images/modern-workshop.jpg';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Excelência',
      description: 'Buscamos sempre a perfeição em cada serviço realizado, mantendo os mais altos padrões de qualidade.'
    },
    {
      icon: Target,
      title: 'Segurança',
      description: 'Priorizamos a proteção e bem-estar de nossos clientes em todos os aspectos do nosso trabalho.'
    },
    {
      icon: Clock,
      title: 'Agilidade',
      description: 'Entendemos a importância do tempo para nossos clientes e trabalhamos com eficiência.'
    },
    {
      icon: Users,
      title: 'Confiança',
      description: 'Construímos relacionamentos duradouros baseados na transparência e honestidade.'
    },
    {
      icon: Award,
      title: 'Conhecimento Técnico',
      description: 'Investimos constantemente em capacitação e atualização da nossa equipe.'
    }
  ];

  const achievements = [
    'Mais de 7 anos de experiência no mercado',
    'Centenas de clientes satisfeitos',
    'Equipe técnica altamente qualificada',
    'Referência na região em assistência técnica',
    'Curso de especialização reconhecido',
    'Atendimento personalizado e diferenciado'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Sobre a Ukajblindagem
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              Mais de 7 anos de experiência oferecendo serviços especializados em assistência técnica 
              para veículos blindados com excelência, agilidade e segurança.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                Nossa História
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A Ukajblindagem nasceu da necessidade de oferecer serviços especializados e de alta qualidade 
                no segmento de assistência técnica para veículos blindados. Com mais de 7 anos de atuação no 
                mercado, construímos nossa reputação baseada na excelência técnica, agilidade no atendimento 
                e compromisso inabalável com a segurança de nossos clientes.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Desde o início, nossa missão tem sido clara: oferecer serviços especializados com excelência, 
                agilidade e segurança, proporcionando tranquilidade e confiança aos nossos clientes. Ao longo 
                dos anos, nos tornamos referência na região, reconhecidos pelo nosso conhecimento técnico 
                especializado e pelo compromisso com a satisfação do cliente.
              </p>
              <p className="text-lg text-gray-600">
                Hoje, continuamos a evoluir e expandir nossos serviços, sempre mantendo os mesmos valores 
                que nos trouxeram até aqui: qualidade, confiança e excelência técnica.
              </p>
            </div>
            <div className="relative">
              <img
                src={technicalServiceImage}
                alt="Nossa história"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
              Nossa Missão
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Oferecer serviços especializados em assistência técnica para veículos blindados, 
              com excelência, agilidade e segurança, proporcionando tranquilidade e confiança 
              aos nossos clientes através do nosso conhecimento técnico especializado.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Os valores que guiam nossa empresa e definem a forma como trabalhamos 
              e nos relacionamos com nossos clientes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Differential Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={modernWorkshopImage}
                alt="Nosso diferencial"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Nosso Diferencial
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                Nossa experiência consolidada ao longo de mais de 7 anos de atuação no mercado 
                nos torna referência na região. Nosso diferencial está no conhecimento técnico 
                especializado, na qualidade dos serviços prestados e no compromisso com a 
                satisfação do cliente.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                Trabalhamos com uma equipe altamente qualificada e em constante atualização, 
                utilizando as melhores práticas e tecnologias disponíveis no mercado. Nosso 
                atendimento personalizado garante que cada cliente receba exatamente o que precisa.
              </p>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                    <span className="text-gray-300">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Nossa Equipe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contamos com uma equipe de profissionais altamente qualificados e especializados 
              em assistência técnica para veículos blindados.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-black text-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={40} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Técnicos Especializados</h3>
              <p className="text-gray-600">
                Profissionais com vasta experiência em manutenção e reparo de veículos blindados.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={40} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Instrutores Qualificados</h3>
              <p className="text-gray-600">
                Equipe responsável pelo nosso curso presencial, com conhecimento prático e teórico.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target size={40} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Atendimento Especializado</h3>
              <p className="text-gray-600">
                Equipe de atendimento treinada para entender as necessidades específicas de cada cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Conheça nossos serviços
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Descubra como nossa experiência e conhecimento técnico podem ajudar 
            com a manutenção do seu veículo blindado.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/servicos"
              className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Ver Nossos Serviços
            </a>
            <a
              href="/contato"
              className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200"
            >
              Entrar em Contato
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

