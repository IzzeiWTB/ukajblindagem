import React from 'react';
import { Shield, Wrench, RotateCcw, Cog, Scissors, Sparkles, Palette, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import maintenanceImage from '../assets/images/maintenance.jpg';
import technicalServiceImage from '../assets/images/technical-service.jpg';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: 'Realto Clave',
      description: 'Serviços especializados em sistemas de travamento e segurança para veículos blindados. Nossa equipe técnica possui expertise para manutenção, reparo e instalação de sistemas de travamento de alta segurança.',
      features: [
        'Instalação de sistemas de travamento',
        'Manutenção preventiva e corretiva',
        'Reparo de fechaduras especiais',
        'Atualização de sistemas de segurança'
      ]
    },
    {
      icon: Shield,
      title: 'Blindagem Automotiva',
      description: 'Oferecemos serviços completos de blindagem automotiva, desde a instalação até a manutenção preventiva e corretiva. Trabalhamos com materiais de alta qualidade e seguimos rigorosamente as normas de segurança.',
      features: [
        'Instalação de blindagem completa',
        'Manutenção de materiais balísticos',
        'Inspeção de integridade',
        'Certificação de qualidade'
      ]
    },
    {
      icon: RotateCcw,
      title: 'Revisão Periódica',
      description: 'Realizamos inspeções regulares e detalhadas para garantir que todos os sistemas de segurança do veículo estejam funcionando perfeitamente. Nossa revisão periódica é essencial para manter a eficácia da blindagem.',
      features: [
        'Inspeção completa dos sistemas',
        'Verificação de integridade estrutural',
        'Teste de funcionamento',
        'Relatório detalhado de condições'
      ]
    },
    {
      icon: Cog,
      title: 'Consertos de Motores e Elevadores',
      description: 'Nossa equipe especializada realiza manutenção e reparo de motores e sistemas de elevadores de vidros em veículos blindados, considerando as especificidades técnicas destes veículos.',
      features: [
        'Reparo de motores especializados',
        'Manutenção de elevadores de vidro',
        'Substituição de componentes',
        'Calibração de sistemas'
      ]
    },
    {
      icon: Scissors,
      title: 'Tapeçaria',
      description: 'Serviços de reforma e manutenção de interiores, incluindo bancos, painéis e demais componentes internos, mantendo o padrão de qualidade e conforto do veículo.',
      features: [
        'Reforma de bancos e estofados',
        'Reparo de painéis internos',
        'Substituição de revestimentos',
        'Restauração de acabamentos'
      ]
    },
    {
      icon: Sparkles,
      title: 'Embelezamento',
      description: 'Oferecemos serviços estéticos para manter a aparência do veículo, incluindo limpeza especializada, enceramento e demais cuidados estéticos específicos para veículos blindados.',
      features: [
        'Limpeza especializada',
        'Enceramento profissional',
        'Polimento de superfícies',
        'Cuidados estéticos específicos'
      ]
    },
    {
      icon: Palette,
      title: 'Lanternagem e Pintura Automotiva',
      description: 'Serviços completos de lanternagem e pintura, realizados por profissionais especializados em veículos blindados, garantindo acabamento perfeito e durabilidade.',
      features: [
        'Reparo de lataria especializada',
        'Pintura com materiais premium',
        'Acabamento profissional',
        'Garantia de durabilidade'
      ]
    }
  ];

  const benefits = [
    'Equipe técnica especializada',
    'Materiais de alta qualidade',
    'Garantia de serviços',
    'Atendimento personalizado',
    'Agilidade na execução',
    'Preços competitivos'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Nossos Serviços
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              Oferecemos uma gama completa de serviços especializados para veículos blindados, 
              sempre com foco na qualidade, segurança e satisfação do cliente.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-black text-white rounded-lg">
                        <IconComponent size={24} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-black mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="text-green-600 flex-shrink-0" size={16} />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Por que escolher nossos serviços?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa experiência e compromisso com a qualidade garantem que você receba 
              o melhor atendimento e os melhores resultados.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <span className="text-lg text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Como Trabalhamos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nosso processo é estruturado para garantir a máxima qualidade e satisfação do cliente.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Avaliação</h3>
              <p className="text-gray-600">Análise detalhada do veículo e identificação das necessidades.</p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Orçamento</h3>
              <p className="text-gray-600">Elaboração de orçamento detalhado e transparente.</p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Execução</h3>
              <p className="text-gray-600">Realização dos serviços com qualidade e agilidade.</p>
            </div>
            <div className="text-center">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Entrega</h3>
              <p className="text-gray-600">Entrega do veículo com garantia e acompanhamento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Nossos Trabalhos
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Veja alguns exemplos dos nossos serviços realizados com excelência e qualidade.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <img
                src={maintenanceImage}
                alt="Serviços de manutenção"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
                <h3 className="text-xl font-semibold text-white">Manutenção Especializada</h3>
              </div>
            </div>
            <div className="relative">
              <img
                src={technicalServiceImage}
                alt="Assistência técnica"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
                <h3 className="text-xl font-semibold text-white">Assistência Técnica</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Precisa de assistência técnica para seu veículo blindado?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Entre em contato conosco e solicite um orçamento personalizado. 
            Nossa equipe está pronta para atender suas necessidades.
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

export default Services;

