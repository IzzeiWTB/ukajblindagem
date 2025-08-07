import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Wrench, GraduationCap, Clock, CheckCircle, Star, ArrowRight } from 'lucide-react';
import heroImage from '../assets/images/hero-car.jpg';
import maintenanceImage from '../assets/images/maintenance.jpg';
import technicalServiceImage from '../assets/images/technical-service.jpg';

const Home = () => {
  const services = [
    {
      icon: Shield,
      title: 'Blindagem Automotiva',
      description: 'Instalação e manutenção de blindagem com materiais de alta qualidade.'
    },
    {
      icon: Wrench,
      title: 'Assistência Técnica',
      description: 'Manutenção especializada para todos os sistemas de veículos blindados.'
    },
    {
      icon: GraduationCap,
      title: 'Curso Presencial',
      description: 'Capacitação profissional com quem é referência no mercado.'
    }
  ];

  const features = [
    'Mais de 7 anos de experiência',
    'Equipe técnica especializada',
    'Atendimento personalizado',
    'Garantia de qualidade',
    'Agilidade na execução',
    'Referência na região'
  ];

  const testimonials = [
    {
      name: 'Cliente Satisfeito',
      text: 'A Ukajblindagem superou minhas expectativas. Profissionais competentes e serviço de excelente qualidade. Recomendo!',
      rating: 5
    },
    {
      name: 'Empresário Local',
      text: 'Experiência e conhecimento técnico impressionantes. Confio meu veículo blindado apenas com a Ukajblindagem.',
      rating: 5
    },
    {
      name: 'Profissional Liberal',
      text: 'Atendimento diferenciado e agilidade na execução dos serviços. São realmente referência no que fazem.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-black to-gray-800 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black opacity-70"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Especialistas em Assistência Técnica para 
                <span className="text-gray-300"> Veículos Blindados</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-gray-200">
                Mais de 7 anos de experiência oferecendo serviços especializados com excelência, 
                agilidade e segurança. Somos referência na região pelo nosso conhecimento técnico 
                e compromisso com a qualidade.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contato"
                  className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 text-center"
                >
                  Solicitar Orçamento
                </Link>
                <Link
                  to="/curso"
                  className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200 text-center"
                >
                  Conhecer Nosso Curso
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Por que escolher a Ukajblindagem?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa experiência consolidada e compromisso com a qualidade nos tornam 
              referência no mercado de assistência técnica para veículos blindados.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <span className="text-lg text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos uma gama completa de serviços especializados para veículos blindados, 
              sempre com foco na qualidade e segurança.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/servicos"
              className="inline-flex items-center space-x-2 bg-black text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              <span>Ver Todos os Serviços</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                Sobre a Ukajblindagem
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A Ukajblindagem é uma empresa especializada em assistência técnica para veículos blindados, 
                com mais de 7 anos de experiência consolidada no mercado. Nossa missão é oferecer serviços 
                especializados com excelência, agilidade e segurança.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Somos reconhecidos como referência na região pelo nosso conhecimento técnico e compromisso 
                com a qualidade. Nossa equipe especializada está sempre pronta para atender às necessidades 
                específicas de cada cliente.
              </p>
              <Link
                to="/sobre"
                className="inline-flex items-center space-x-2 text-black font-semibold hover:text-gray-700 transition-colors duration-200"
              >
                <span>Saiba Mais Sobre Nós</span>
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className="relative">
              <img
                src={technicalServiceImage}
                alt="Assistência técnica especializada"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={maintenanceImage}
                alt="Curso presencial de blindagem"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Curso Presencial de Especialização
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                Oferecemos curso presencial para profissionais que desejam se especializar em serviços 
                técnicos de blindagem automotiva. Aprenda com quem já é referência no mercado e desenvolva 
                habilidades práticas e diretas.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                  <span>Conhecimento prático e direto</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                  <span>Instrutores com mais de 7 anos de experiência</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                  <span>Certificado de conclusão</span>
                </div>
              </div>
              <Link
                to="/curso"
                className="inline-flex items-center space-x-2 bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                <span>Saiba Mais Sobre o Curso</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A satisfação dos nossos clientes é nossa maior recompensa. 
              Veja o que eles têm a dizer sobre nossos serviços.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-black">- {testimonial.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/depoimentos"
              className="inline-flex items-center space-x-2 text-black font-semibold hover:text-gray-700 transition-colors duration-200"
            >
              <span>Ver Mais Depoimentos</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Pronto para cuidar do seu veículo blindado?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar com a manutenção 
            e assistência técnica do seu veículo blindado.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/contato"
              className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Solicitar Orçamento
            </Link>
            <a
              href="https://wa.me/"
              className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

