import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, Instagram, Facebook, Linkedin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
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
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const services = [
    'Realto Clave',
    'Blindagem Automotiva',
    'Revisão Periódica',
    'Consertos de Motores e Elevadores',
    'Tapeçaria',
    'Embelezamento',
    'Lanternagem e Pintura',
    'Curso Presencial',
    'Outro'
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      info: '(11) 99999-9999',
      link: 'tel:+5511999999999'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      info: '(11) 99999-9999',
      link: 'https://wa.me/5511999999999'
    },
    {
      icon: Mail,
      title: 'E-mail',
      info: 'contato@ukajblindagem.com',
      link: 'mailto:contato@ukajblindagem.com'
    },
    {
      icon: MapPin,
      title: 'Endereço',
      info: 'São Paulo, SP',
      link: '#'
    }
  ];

  const businessHours = [
    { day: 'Segunda a Sexta', hours: '08:00 - 18:00' },
    { day: 'Sábado', hours: '08:00 - 12:00' },
    { day: 'Domingo', hours: 'Fechado' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Entre em Contato
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              Estamos prontos para atender suas necessidades em assistência técnica 
              para veículos blindados. Fale conosco!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">
                Solicite um Orçamento
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Preencha o formulário abaixo e nossa equipe entrará em contato 
                para fornecer um orçamento personalizado para suas necessidades.
              </p>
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Seu nome completo"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="seu@email.com"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Serviço de Interesse
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                    >
                      <option value="">Selecione um serviço</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="Descreva suas necessidades ou dúvidas..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-black text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Enviar Mensagem</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">
                Informações de Contato
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Entre em contato conosco através dos canais abaixo. 
                Estamos sempre prontos para atender você.
              </p>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-black">{contact.title}</h3>
                        <a
                          href={contact.link}
                          className="text-gray-600 hover:text-black transition-colors duration-200"
                        >
                          {contact.info}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Business Hours */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="text-black" size={24} />
                  <h3 className="text-lg font-semibold text-black">Horário de Funcionamento</h3>
                </div>
                <div className="space-y-2">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700">{schedule.day}</span>
                      <span className="text-black font-medium">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-lg font-semibold text-black mb-4">Redes Sociais</h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="#"
                    className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Facebook size={24} />
                  </a>
                  <a
                    href="#"
                    className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Nossa Localização
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Estamos estrategicamente localizados para melhor atender nossos clientes 
              na região metropolitana de São Paulo.
            </p>
          </div>
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={64} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Mapa será integrado aqui</p>
              <p className="text-sm text-gray-500 mt-2">São Paulo, SP</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600">
              Esclarecemos as principais dúvidas sobre nossos serviços.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-black mb-3">
                Qual é o prazo para execução dos serviços?
              </h3>
              <p className="text-gray-600">
                O prazo varia conforme o tipo de serviço. Revisões periódicas geralmente 
                são concluídas em 1-2 dias, enquanto serviços mais complexos podem levar 
                de 3 a 7 dias úteis. Fornecemos um cronograma detalhado no orçamento.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-black mb-3">
                Vocês oferecem garantia nos serviços?
              </h3>
              <p className="text-gray-600">
                Sim, todos os nossos serviços possuem garantia. O período varia conforme 
                o tipo de serviço realizado, sendo detalhado no contrato de prestação de serviços.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-black mb-3">
                Como funciona o curso presencial?
              </h3>
              <p className="text-gray-600">
                Nosso curso tem duração de 36 horas, distribuídas em 5 dias intensivos. 
                Inclui teoria e prática, com certificado de conclusão. As turmas são 
                limitadas para garantir atendimento personalizado.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-black mb-3">
                Atendem veículos de todas as marcas?
              </h3>
              <p className="text-gray-600">
                Sim, nossa equipe tem experiência com veículos blindados de todas as 
                marcas e modelos. Trabalhamos com diferentes tipos de blindagem e 
                sistemas de segurança.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Pronto para começar?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Entre em contato conosco agora mesmo e descubra como podemos 
            ajudar com a manutenção do seu veículo blindado.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="https://wa.me/5511999999999"
              className="bg-green-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+5511999999999"
              className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Phone size={20} />
              <span>Ligar Agora</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

