'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Olá! Sou o TomTom, assistente virtual da Frame&Code. Como posso ajudar você hoje?' }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (inputMessage.trim() === '' || isLoading) return

    // Adiciona mensagem do usuário
    const userMessage = { role: 'user', content: inputMessage }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInputMessage('')
    setIsLoading(true)

    try {
      // Chama a API do ChatGPT
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages
        })
      })

      const data = await response.json()

      if (response.ok) {
        // Adiciona resposta do TomTom
        setMessages([...newMessages, { 
          role: 'assistant', 
          content: data.message 
        }])
      } else {
        // Mensagem de erro
        setMessages([...newMessages, { 
          role: 'assistant', 
          content: 'Desculpe, tive um problema ao processar sua mensagem. Por favor, entre em contato pelo email mrmframecode@gmail.com ou WhatsApp!' 
        }])
      }
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: 'Desculpe, ocorreu um erro. Por favor, tente novamente ou entre em contato pelo email mrmframecode@gmail.com!' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen relative">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#0a0a0a]/95 via-[#1a1a1a]/95 to-[#0a0a0a]/95 backdrop-blur-md border-b border-[#4a9eff]/20 shadow-[0_4px_20px_rgba(74,158,255,0.1)]">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#home" className="text-2xl font-bold text-white">
              FRAME<span className="text-[#4a9eff]">&</span>CODE
            </a>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-300 hover:text-[#4a9eff] transition-colors">
                Início
              </a>
              <a href="#servicos" className="text-gray-300 hover:text-[#4a9eff] transition-colors">
                Serviços
              </a>
              <a href="#sobre" className="text-gray-300 hover:text-[#4a9eff] transition-colors">
                Sobre
              </a>
              <a href="#contato" className="text-gray-300 hover:text-[#4a9eff] transition-colors">
                Contato
              </a>
              <a 
                href="#contato" 
                className="bg-[#4a9eff] hover:bg-[#3a8eef] text-white px-6 py-2 rounded-lg transition-all duration-300"
              >
                Fale Conosco
              </a>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0d0d0d]">
        {/* Metallic background effects */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Grid metalico */}
          <div className="absolute inset-0" style={{
            backgroundImage: `
              repeating-linear-gradient(90deg, rgba(74, 158, 255, 0.03) 0px, transparent 3px, transparent 40px),
              repeating-linear-gradient(0deg, rgba(74, 158, 255, 0.03) 0px, transparent 3px, transparent 40px)
            `
          }}></div>
          
          {/* Linhas superior e inferior */}
          <div className="absolute top-0 right-0 w-1/2 h-1 bg-gradient-to-l from-[#4a9eff] via-[#4a9eff]/50 to-transparent shadow-[0_0_20px_rgba(74,158,255,0.5)]"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1 bg-gradient-to-r from-[#4a9eff] via-[#4a9eff]/50 to-transparent shadow-[0_0_20px_rgba(74,158,255,0.5)]"></div>
          
          {/* Luz azul piscando - sutil */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4a9eff]/40 rounded-full blur-3xl animate-[pulse-blue_2s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-[#4a9eff]/35 rounded-full blur-3xl animate-[pulse-blue_2s_ease-in-out_infinite_0.5s]"></div>
          <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-[#4a9eff]/30 rounded-full blur-3xl animate-[pulse-blue_2s_ease-in-out_infinite_1s]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          {/* Logo/Title */}
          <h1 className="text-6xl md:text-8xl font-bold mb-8 text-white tracking-tight drop-shadow-[0_0_30px_rgba(74,158,255,0.3)]">
            FRAME<span className="text-[#4a9eff] drop-shadow">&</span>CODE
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-16 max-w-3xl mx-auto">
            Transformando ideias em soluções digitais inovadoras
          </p>

          {/* Services Grid */}
          <div id="servicos" className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-20">
            {/* Service 1 */}
            <div className="group bg-gradient-to-br from-[#1a1a1a]/80 to-[#0d0d0d]/80 backdrop-blur-sm border border-[#2a2a2a] hover:border-[#4a9eff] hover:shadow-[0_0_30px_rgba(74,158,255,0.2)] rounded-lg p-8 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-[#0d0d0d] rounded-lg border border-[#4a9eff]">
                  <svg className="w-8 h-8 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white text-left">Anúncios com gravação personalizada</h3>
              </div>
              <p className="text-gray-400 text-left">Criação de vídeos personalizados para destacar sua marca</p>
            </div>

            {/* Service 2 */}
            <div className="group bg-gradient-to-br from-[#1a1a1a]/80 to-[#0d0d0d]/80 backdrop-blur-sm border border-[#2a2a2a] hover:border-[#4a9eff] hover:shadow-[0_0_30px_rgba(74,158,255,0.2)] rounded-lg p-8 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-[#0d0d0d] rounded-lg border border-[#4a9eff]">
                  <svg className="w-8 h-8 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white text-left">Gestão de tráfego pago</h3>
              </div>
              <p className="text-gray-400 text-left">Otimização de campanhas para máximo ROI</p>
            </div>

            {/* Service 3 */}
            <div className="group bg-gradient-to-br from-[#1a1a1a]/80 to-[#0d0d0d]/80 backdrop-blur-sm border border-[#2a2a2a] hover:border-[#4a9eff] hover:shadow-[0_0_30px_rgba(74,158,255,0.2)] rounded-lg p-8 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-[#0d0d0d] rounded-lg border border-[#4a9eff]">
                  <svg className="w-8 h-8 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white text-left">Automação de processos</h3>
              </div>
              <p className="text-gray-400 text-left">Sistemas inteligentes para otimizar seu fluxo de trabalho</p>
            </div>

            {/* Service 4 */}
            <div className="group bg-gradient-to-br from-[#1a1a1a]/80 to-[#0d0d0d]/80 backdrop-blur-sm border border-[#2a2a2a] hover:border-[#4a9eff] hover:shadow-[0_0_30px_rgba(74,158,255,0.2)] rounded-lg p-8 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-[#0d0d0d] rounded-lg border border-[#4a9eff]">
                  <svg className="w-8 h-8 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white text-left">Sites profissionais</h3>
              </div>
              <p className="text-gray-400 text-left">Desenvolvimento web moderno e responsivo</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-16">
            <a 
              href="#contato"
              className="inline-block bg-[#4a9eff] hover:bg-[#3a8eef] text-white font-semibold px-12 py-4 rounded-lg text-lg transition-all duration-300 hover:transform hover:scale-105 hover:shadow-[0_0_30px_rgba(74,158,255,0.5)]"
            >
              Solicite um Orçamento
            </a>
          </div>
        </div>
      </div>

      {/* Quem Somos Section */}
      <section id="sobre" className="py-20 px-4 relative bg-[#0d0d0d] border-t border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-8">
            Quem <span className="text-[#4a9eff]">Somos</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-300 text-center mb-8 leading-relaxed">
              A <span className="text-white font-semibold">Frame&Code</span> é uma agência digital especializada 
              em transformar negócios através da tecnologia e inovação. Combinamos criatividade, estratégia 
              e expertise técnica para entregar soluções digitais que geram resultados reais.
            </p>
            <p className="text-lg text-gray-400 text-center leading-relaxed">
              Nossa missão é impulsionar o crescimento dos nossos clientes através de estratégias digitais 
              personalizadas, desde a criação de conteúdo visual impactante até o desenvolvimento de sistemas 
              automatizados que otimizam processos e aumentam a eficiência operacional.
            </p>
          </div>

          {/* Diferenciais */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#1a1a1a] rounded-lg border border-[#4a9eff]">
                <svg className="w-10 h-10 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Resultados Rápidos</h3>
              <p className="text-gray-400">Estratégias ágeis que aceleram o crescimento do seu negócio</p>
            </div>

            <div className="text-center p-6">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#1a1a1a] rounded-lg border border-[#4a9eff]">
                <svg className="w-10 h-10 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Qualidade Garantida</h3>
              <p className="text-gray-400">Compromisso com excelência em cada projeto entregue</p>
            </div>

            <div className="text-center p-6">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#1a1a1a] rounded-lg border border-[#4a9eff]">
                <svg className="w-10 h-10 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Suporte Dedicado</h3>
              <p className="text-gray-400">Atendimento personalizado para atender suas necessidades</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-20 px-4 relative bg-[#000000] border-t border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-8">
            Entre em <span className="text-[#4a9eff]">Contato</span>
          </h2>
          <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16">
            Pronto para transformar seu negócio? Entre em contato conosco e descubra como podemos ajudar!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Email */}
            <a 
              href="mailto:mrmframecode@gmail.com"
              className="group bg-gradient-to-br from-[#1a1a1a]/80 to-[#0d0d0d]/80 backdrop-blur-sm border border-[#2a2a2a] hover:border-[#4a9eff] hover:shadow-[0_0_30px_rgba(74,158,255,0.2)] rounded-lg p-8 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-[#0d0d0d] rounded-lg border border-[#4a9eff]">
                  <svg className="w-8 h-8 text-[#4a9eff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-white mb-1">Email</h3>
                  <p className="text-[#4a9eff] group-hover:underline">mrmframecode@gmail.com</p>
                </div>
              </div>
              <p className="text-gray-400">Envie-nos um email e responderemos em breve</p>
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/5577981648927"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-[#1a1a1a]/80 to-[#0d0d0d]/80 backdrop-blur-sm border border-[#2a2a2a] hover:border-[#4a9eff] hover:shadow-[0_0_30px_rgba(74,158,255,0.2)] rounded-lg p-8 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-[#0d0d0d] rounded-lg border border-[#4a9eff]">
                  <svg className="w-8 h-8 text-[#4a9eff]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-white mb-1">WhatsApp</h3>
                  <p className="text-[#4a9eff] group-hover:underline">Enviar mensagem</p>
                </div>
              </div>
              <p className="text-gray-400">Fale conosco diretamente pelo WhatsApp</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-[#0d0d0d] border-t border-[#2a2a2a] py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Frame<span className="text-[#4a9eff]">&</span>Code</span>. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Chat Widget Flutuante - TomTom */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Chat Panel */}
        {isChatOpen && (
          <div className="mb-4 w-96 h-[500px] bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] border border-[#4a9eff]/30 rounded-2xl shadow-[0_0_40px_rgba(74,158,255,0.3)] flex flex-col overflow-hidden animate-[slideUp_0.3s_ease-out]">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#4a9eff] to-[#3a8eef] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-2xl">🤖</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white">TomTom</h3>
                  <p className="text-xs text-white/80">Assistente Frame&Code</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.role === 'user'
                        ? 'bg-[#4a9eff] text-white rounded-br-none'
                        : 'bg-[#2a2a2a] text-gray-200 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#2a2a2a] text-gray-200 rounded-2xl rounded-bl-none p-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-[#4a9eff] rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-[#4a9eff] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-[#4a9eff] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-[#2a2a2a]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  disabled={isLoading}
                  className="flex-1 bg-[#2a2a2a] text-white placeholder-gray-500 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#4a9eff] disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#4a9eff] hover:bg-[#3a8eef] text-white p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Chat Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-gradient-to-r from-[#4a9eff] to-[#3a8eef] text-white w-16 h-16 rounded-full shadow-[0_0_30px_rgba(74,158,255,0.5)] hover:shadow-[0_0_40px_rgba(74,158,255,0.7)] transition-all duration-300 flex items-center justify-center hover:scale-110"
        >
          {isChatOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          )}
        </button>
      </div>
    </main>
  )
}
