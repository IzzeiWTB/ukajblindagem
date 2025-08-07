import React, { useState } from 'react';
import { GraduationCap, Clock, Users, Award, CheckCircle, BookOpen, Target, Calendar, MapPin, DollarSign } from 'lucide-react';
import modernWorkshopImage from '../assets/images/modern-workshop.jpg';
import technicalServiceImage from '../assets/images/technical-service.jpg';

const Course = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Obrigado pelo seu interesse! Entraremos em contato em breve.');
  };

  const courseModules = [
    {
      title: 'Fundamentos da Blindagem Automotiva',
      description: 'Conceitos básicos, história e evolução da blindagem veicular.',
      duration: '4 horas'
    },
    {
      title: 'Tipos de Materiais e Aplicações',
      description: 'Conhecimento sobre diferentes materiais balísticos e suas características.',
      duration: '6 horas'
    },
    {
      title: 'Técnicas de Instalação e Manutenção',
      description: 'Procedimentos práticos para instalação e manutenção de blindagens.',
      duration: '8 horas'
    },
    {
      title: 'Sistemas de Segurança Específicos',
      description: 'Estudo detalhado dos sistemas de travamento e segurança.',
      duration: '4 horas'
    },
    {
      title: 'Revisão e Inspeção de Blindagens',
      description: 'Métodos de inspeção e avaliação da integridade das blindagens.',
      duration: '4 horas'
    },
    {
      title: 'Normas e Regulamentações',
      description: 'Legislação e normas técnicas aplicáveis ao setor.',
      duration: '2 horas'
    },
    {
      title: 'Práticas de Segurança no Trabalho',
      description: 'Procedimentos de segurança e prevenção de acidentes.',
      duration: '2 horas'
    },
    {
      title: 'Casos Práticos e Estudos de Caso',
      description: 'Análise de situações reais e resolução de problemas práticos.',
      duration: '6 horas'
    }
  ];

  const benefits = [
    'Conhecimento prático e direto',
    'Instrutores com mais de 7 anos de experiência',
    'Certificado de conclusão reconhecido',
    'Material didático incluso',
    'Aulas práticas em oficina equipada',
    'Networking com profissionais do setor',
    'Suporte pós-curso',
    'Oportunidades de trabalho'
  ];

  const targetAudience = [
    'Mecânicos que desejam se especializar',
    'Funileiros interessados em blindagem',
    'Donos de oficinas que querem expandir serviços',
    'Profissionais do setor automotivo',
    'Técnicos em busca de especialização',
    'Empreendedores do ramo automotivo'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Curso Presencial de Especialização
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              Aprenda com quem é referência no mercado. Mais de 7 anos de experiência 
              compartilhando conhecimento prático e direto em blindagem automotiva.
            </p>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
                Sobre o Curso
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Nosso curso presencial é destinado a profissionais que desejam se especializar em serviços 
                técnicos de blindagem automotiva. Com mais de 7 anos de experiência no mercado, compartilhamos 
                conhecimento prático e direto com quem já é referência no setor.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                O curso combina teoria e prática, proporcionando aos alunos uma formação completa e 
                atualizada sobre as técnicas mais modernas de blindagem e manutenção de veículos blindados.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Clock size={24} />
                  </div>
                  <h3 className="font-semibold text-black">36 Horas</h3>
                  <p className="text-gray-600 text-sm">Duração Total</p>
                </div>
                <div className="text-center">
                  <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Users size={24} />
                  </div>
                  <h3 className="font-semibold text-black">Turmas Pequenas</h3>
                  <p className="text-gray-600 text-sm">Máximo 15 alunos</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={modernWorkshopImage}
                alt="Curso de blindagem"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Público-Alvo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Este curso é ideal para profissionais que desejam se especializar 
              ou expandir seus conhecimentos na área de blindagem automotiva.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudience.map((audience, index) => (
              <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                <Target className="text-black flex-shrink-0" size={20} />
                <span className="text-gray-700">{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Modules */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Conteúdo Programático
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nosso curso abrange todos os aspectos essenciais da blindagem automotiva, 
              desde os fundamentos até as práticas mais avançadas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courseModules.map((module, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-2">{module.title}</h3>
                    <p className="text-gray-600 mb-3">{module.description}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock size={16} />
                      <span>{module.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={technicalServiceImage}
                alt="Benefícios do curso"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Benefícios do Curso
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Ao concluir nosso curso, você estará preparado para atuar com confiança 
                no mercado de blindagem automotiva, com conhecimento prático e certificação reconhecida.
              </p>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Informações do Curso
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Confira os detalhes sobre modalidade, duração, local e investimento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={24} />
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Modalidade</h3>
              <p className="text-gray-600">Presencial</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={24} />
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Duração</h3>
              <p className="text-gray-600">36 horas<br />5 dias intensivos</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Local</h3>
              <p className="text-gray-600">A definir<br />São Paulo, SP</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-black text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign size={24} />
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Investimento</h3>
              <p className="text-gray-600">Consulte valores<br />Parcelamento disponível</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Manifeste seu Interesse
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Preencha o formulário abaixo e entraremos em contato com mais informações 
              sobre as próximas turmas e condições especiais.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    Experiência na Área
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                  >
                    <option value="">Selecione...</option>
                    <option value="iniciante">Iniciante</option>
                    <option value="intermediario">Intermediário</option>
                    <option value="avancado">Avançado</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem (opcional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Conte-nos mais sobre seu interesse no curso..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
                >
                  Enviar Interesse
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Tem dúvidas sobre o curso?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Entre em contato conosco para esclarecer suas dúvidas e obter mais informações 
            sobre o curso de especialização em blindagem automotiva.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/contato"
              className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Entrar em Contato
            </a>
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

export default Course;

