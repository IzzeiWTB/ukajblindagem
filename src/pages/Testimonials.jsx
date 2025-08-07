import React from 'react';
import { Star, Quote, Award, Users, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Testimonials = () => {
  const clientTestimonials = [
    {
      name: 'Carlos Silva',
      role: 'Empresário',
      text: 'A Ukajblindagem superou minhas expectativas. Profissionais competentes e serviço de excelente qualidade. Meu veículo ficou perfeito e o atendimento foi excepcional. Recomendo sem hesitar!',
      rating: 5,
      service: 'Revisão Periódica'
    },
    {
      name: 'Ana Paula Santos',
      role: 'Profissional Liberal',
      text: 'Experiência e conhecimento técnico impressionantes. Confio meu veículo blindado apenas com a Ukajblindagem. A equipe é muito profissional e sempre me deixa tranquila quanto à segurança.',
      rating: 5,
      service: 'Manutenção Completa'
    },
    {
      name: 'Roberto Oliveira',
      role: 'Diretor Comercial',
      text: 'Atendimento diferenciado e agilidade na execução dos serviços. São realmente referência no que fazem. Já indiquei para vários colegas e todos ficaram satisfeitos.',
      rating: 5,
      service: 'Blindagem Automotiva'
    },
    {
      name: 'Mariana Costa',
      role: 'Médica',
      text: 'Profissionais extremamente qualificados e atenciosos. O serviço foi executado com perfeição e dentro do prazo prometido. Sinto-me muito mais segura agora.',
      rating: 5,
      service: 'Conserto de Elevadores'
    },
    {
      name: 'Fernando Almeida',
      role: 'Advogado',
      text: 'Excelente qualidade nos serviços e preço justo. A Ukajblindagem demonstra conhecimento técnico superior e compromisso com a satisfação do cliente.',
      rating: 5,
      service: 'Tapeçaria'
    },
    {
      name: 'Juliana Rodrigues',
      role: 'Empresária',
      text: 'Serviço impecável! A equipe é muito profissional e o resultado final superou minhas expectativas. Recomendo a todos que precisam de serviços especializados.',
      rating: 5,
      service: 'Embelezamento'
    }
  ];

  const courseTestimonials = [
    {
      name: 'João Pereira',
      role: 'Ex-aluno do Curso',
      text: 'O curso da Ukajblindagem me deu o conhecimento necessário para expandir minha oficina. Hoje atendo clientes com veículos blindados com total segurança e confiança.',
      rating: 5,
      achievement: 'Abriu nova linha de serviços'
    },
    {
      name: 'Pedro Martins',
      role: 'Mecânico Especializado',
      text: 'Curso excepcional! Os instrutores têm vasta experiência prática e conseguem transmitir o conhecimento de forma clara. Minha renda aumentou significativamente após a especialização.',
      rating: 5,
      achievement: 'Aumento de 40% na renda'
    },
    {
      name: 'Lucas Fernandes',
      role: 'Proprietário de Oficina',
      text: 'Investimento que valeu muito a pena. O curso me capacitou para oferecer serviços diferenciados e conquistar um novo nicho de mercado. Recomendo fortemente.',
      rating: 5,
      achievement: 'Novo nicho de mercado'
    },
    {
      name: 'Rafael Santos',
      role: 'Funileiro Especializado',
      text: 'Conhecimento prático e direto com quem realmente entende do assunto. Saí do curso preparado para trabalhar com veículos blindados e já estou colhendo os frutos.',
      rating: 5,
      achievement: 'Especialização reconhecida'
    }
  ];

  const stats = [
    {
      number: '7+',
      label: 'Anos de Experiência',
      icon: Award
    },
    {
      number: '500+',
      label: 'Clientes Atendidos',
      icon: Users
    },
    {
      number: '100+',
      label: 'Profissionais Capacitados',
      icon: CheckCircle
    },
    {
      number: '98%',
      label: 'Satisfação dos Clientes',
      icon: Star
    }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Depoimentos e Resultados
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              A satisfação dos nossos clientes é nossa maior recompensa. 
              Veja o que eles têm a dizer sobre nossos serviços e resultados.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-3xl font-bold text-black mb-2">{stat.number}</h3>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Depoimentos de Clientes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossos clientes são nossa melhor referência. Veja o que eles dizem 
              sobre a qualidade dos nossos serviços e atendimento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clientTestimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-center mb-4">
                  <Quote className="text-gray-400 mr-2" size={24} />
                  <div className="flex">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-black">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                  <p className="text-sm text-black font-medium mt-1">Serviço: {testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Results */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Resultados do Nosso Curso
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Nossos ex-alunos são prova do sucesso do nosso método de ensino. 
              Veja como o curso transformou suas carreiras profissionais.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courseTestimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors duration-200">
                <div className="flex items-center mb-4">
                  <Quote className="text-gray-400 mr-2" size={24} />
                  <div className="flex">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-600 pt-4">
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <div className="mt-2 inline-flex items-center space-x-2 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                    <CheckCircle size={16} />
                    <span>{testimonial.achievement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Casos de Sucesso
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Histórias reais de transformação e crescimento profissional 
              através dos nossos serviços e curso de especialização.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-black mb-4">
                Expansão de Negócio
              </h3>
              <p className="text-gray-600 mb-4">
                João, proprietário de uma oficina mecânica tradicional, participou do nosso curso 
                e conseguiu expandir seus serviços para atender veículos blindados. Em 6 meses, 
                sua receita aumentou em 60% e ele se tornou referência na região.
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  +60% de receita
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  Novo nicho de mercado
                </span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-black mb-4">
                Especialização Profissional
              </h3>
              <p className="text-gray-600 mb-4">
                Maria, técnica automotiva, buscava se especializar em uma área específica. 
                Após nosso curso, ela se tornou especialista em manutenção de veículos blindados 
                e hoje é procurada por clientes de toda a região metropolitana.
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  Especialista reconhecida
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  Clientela ampliada
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Por que Confiar na Ukajblindagem?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Experiência Comprovada</h3>
              <p className="text-gray-600">
                Mais de 7 anos no mercado com centenas de clientes satisfeitos e 
                resultados comprovados em toda a região.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Qualidade Garantida</h3>
              <p className="text-gray-600">
                Todos os nossos serviços são executados com os mais altos padrões 
                de qualidade e acompanhados de garantia.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Equipe Especializada</h3>
              <p className="text-gray-600">
                Nossa equipe é formada por profissionais altamente qualificados 
                e em constante atualização técnica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Seja o próximo caso de sucesso
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Junte-se aos nossos clientes satisfeitos e descubra como podemos 
            ajudar você a alcançar seus objetivos.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/contato"
              className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Solicitar Orçamento
            </Link>
            <Link
              to="/curso"
              className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200"
            >
              Conhecer o Curso
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;

