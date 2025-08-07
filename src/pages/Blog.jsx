import React from 'react';
import { Calendar, User, ArrowRight, BookOpen, Shield, Wrench, AlertTriangle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: 'Manutenção Preventiva em Veículos Blindados: O que Você Precisa Saber',
    excerpt: 'A manutenção preventiva é fundamental para garantir a segurança e durabilidade dos veículos blindados. Descubra as principais práticas e cuidados essenciais.',
    content: `A manutenção preventiva em veículos blindados é muito mais do que uma simples revisão. É um investimento na sua segurança e na longevidade do seu patrimônio. Com mais de 7 anos de experiência no setor, a Ukajblindagem compartilha os principais cuidados que todo proprietário de veículo blindado deve conhecer.

    **Por que a manutenção preventiva é crucial?**
    
    Veículos blindados possuem características únicas que exigem cuidados especiais. O peso adicional da blindagem, os sistemas de segurança específicos e os materiais especializados demandam uma abordagem técnica diferenciada.
    
    **Principais pontos de atenção:**
    
    1. **Sistema de Suspensão**: O peso extra da blindagem exige verificações mais frequentes dos componentes da suspensão.
    
    2. **Freios**: O sistema de frenagem trabalha com maior intensidade devido ao peso adicional.
    
    3. **Pneus**: Desgaste acelerado devido ao peso e necessidade de calibragem específica.
    
    4. **Sistemas Elétricos**: Verificação dos sistemas de travamento e segurança específicos.
    
    **Frequência recomendada:**
    
    - Revisão geral: a cada 6 meses ou 10.000 km
    - Inspeção de blindagem: anualmente
    - Verificação de sistemas de segurança: a cada 3 meses
    
    A Ukajblindagem oferece um programa completo de manutenção preventiva, desenvolvido especificamente para veículos blindados. Nossa equipe especializada garante que seu veículo mantenha os mais altos padrões de segurança e performance.`,
    author: 'Equipe Ukajblindagem',
    date: '15 de Janeiro, 2025',
    readTime: '8 min',
    category: 'Manutenção',
    image: '/api/placeholder/600/400'
  };

  const blogPosts = [
    {
      id: 2,
      title: 'Sinais de que Seu Veículo Blindado Precisa de Revisão',
      excerpt: 'Aprenda a identificar os principais sinais que indicam a necessidade de uma revisão técnica no seu veículo blindado.',
      author: 'Equipe Técnica',
      date: '10 de Janeiro, 2025',
      readTime: '5 min',
      category: 'Diagnóstico',
      icon: AlertTriangle
    },
    {
      id: 3,
      title: 'A Importância da Revisão Periódica em Blindagens',
      excerpt: 'Entenda por que a revisão periódica é essencial para manter a eficácia da blindagem e garantir sua segurança.',
      author: 'Especialistas Ukajblindagem',
      date: '5 de Janeiro, 2025',
      readTime: '6 min',
      category: 'Segurança',
      icon: Shield
    },
    {
      id: 4,
      title: 'Como Escolher uma Oficina Especializada em Veículos Blindados',
      excerpt: 'Dicas importantes para escolher a oficina certa para manutenção do seu veículo blindado.',
      author: 'Consultores Ukajblindagem',
      date: '28 de Dezembro, 2024',
      readTime: '7 min',
      category: 'Dicas',
      icon: CheckCircle
    },
    {
      id: 5,
      title: 'Cuidados Especiais com a Tapeçaria de Veículos Blindados',
      excerpt: 'Saiba como manter o interior do seu veículo blindado sempre em perfeitas condições.',
      author: 'Equipe de Tapeçaria',
      date: '20 de Dezembro, 2024',
      readTime: '4 min',
      category: 'Manutenção',
      icon: Wrench
    },
    {
      id: 6,
      title: 'Tecnologias Modernas em Blindagem Automotiva',
      excerpt: 'Conheça as mais recentes inovações em materiais e técnicas de blindagem automotiva.',
      author: 'Equipe de Pesquisa',
      date: '15 de Dezembro, 2024',
      readTime: '9 min',
      category: 'Tecnologia',
      icon: BookOpen
    },
    {
      id: 7,
      title: 'Mitos e Verdades sobre Veículos Blindados',
      excerpt: 'Esclarecemos as principais dúvidas e derrubamos mitos comuns sobre veículos blindados.',
      author: 'Especialistas Ukajblindagem',
      date: '10 de Dezembro, 2024',
      readTime: '6 min',
      category: 'Educativo',
      icon: Shield
    }
  ];

  const categories = [
    { name: 'Manutenção', count: 8 },
    { name: 'Segurança', count: 6 },
    { name: 'Dicas', count: 5 },
    { name: 'Tecnologia', count: 4 },
    { name: 'Diagnóstico', count: 3 },
    { name: 'Educativo', count: 3 }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Blog & Dicas Técnicas
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              Conhecimento especializado sobre manutenção, cuidados e tecnologias 
              em veículos blindados, direto dos nossos especialistas.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
              Artigo em Destaque
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                  {featuredPost.category}
                </span>
                <div className="flex items-center space-x-1">
                  <Calendar size={16} />
                  <span>{featuredPost.date}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User size={16} />
                  <span>{featuredPost.author}</span>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{featuredPost.readTime} de leitura</span>
                <button className="inline-flex items-center space-x-2 text-black font-semibold hover:text-gray-700 transition-colors duration-200">
                  <span>Ler Artigo Completo</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <BookOpen size={64} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-black mb-8">Últimos Artigos</h2>
              <div className="space-y-8">
                {blogPosts.map((post) => {
                  const IconComponent = post.icon;
                  return (
                    <article key={post.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center">
                            <IconComponent size={24} />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                              {post.category}
                            </span>
                            <div className="flex items-center space-x-1">
                              <Calendar size={14} />
                              <span>{post.date}</span>
                            </div>
                          </div>
                          <h3 className="text-xl font-semibold text-black mb-3 hover:text-gray-700 cursor-pointer">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 mb-4">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <User size={14} />
                                <span>{post.author}</span>
                              </div>
                              <span>{post.readTime} de leitura</span>
                            </div>
                            <button className="inline-flex items-center space-x-1 text-black font-medium hover:text-gray-700 transition-colors duration-200">
                              <span>Ler mais</span>
                              <ArrowRight size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Categories */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-black mb-4">Categorias</h3>
                  <ul className="space-y-2">
                    {categories.map((category, index) => (
                      <li key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                        <span className="text-gray-700 hover:text-black cursor-pointer transition-colors">
                          {category.name}
                        </span>
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                          {category.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Newsletter */}
                <div className="bg-black text-white rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Receba Nossas Dicas</h3>
                  <p className="text-gray-300 mb-4">
                    Inscreva-se para receber dicas exclusivas sobre manutenção de veículos blindados.
                  </p>
                  <form className="space-y-3">
                    <input
                      type="email"
                      placeholder="Seu e-mail"
                      className="w-full px-4 py-2 rounded-md text-black focus:ring-2 focus:ring-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-white text-black px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors duration-200"
                    >
                      Inscrever-se
                    </button>
                  </form>
                </div>

                {/* Popular Posts */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-black mb-4">Artigos Populares</h3>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post, index) => (
                      <div key={post.id} className="flex items-start space-x-3">
                        <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {index + 1}
                        </span>
                        <div>
                          <h4 className="text-sm font-medium text-black hover:text-gray-700 cursor-pointer line-clamp-2">
                            {post.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Precisa de ajuda especializada?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Nossa equipe de especialistas está pronta para atender suas necessidades 
            em manutenção e assistência técnica para veículos blindados.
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

export default Blog;

