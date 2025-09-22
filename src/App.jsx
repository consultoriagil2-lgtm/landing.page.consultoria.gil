import './App.css'
import { useState } from 'react'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Input } from './components/ui/input'
import { Textarea } from './components/ui/textarea'
import { Badge } from './components/ui/badge'
import { 
  Dumbbell, 
  Users, 
  MessageCircle, 
  CheckCircle, 
  Star, 
  Trophy,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import heroImage from './assets/hero-image.png'
import logoImage from './assets/logo.jpg'

import aboutImage from './assets/about-image.jpg'

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const transformacoes = [
    '/images/antes-depois/antesedepois.jpg',
    '/images/antes-depois/antesedepois2.jpg',
    '/images/antes-depois/antesedepois3.jpg',
    '/images/antes-depois/antesedepois5.jpg',
    '/images/antes-depois/antesedepois7.jpg',
    '/images/antes-depois/antesedepois8.jpg',
    '/images/antes-depois/antesedepois9.jpg',
    '/images/antes-depois/antesedepois10.jpg'
  ];

  const scrollToTransformacoes = () => {
    const element = document.getElementById('transformacoes');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(transformacoes.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(transformacoes.length / 3)) % Math.ceil(transformacoes.length / 3));
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">
              Consultoria Gil
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">Início</a>
              <a href="#planos" className="text-foreground hover:text-primary transition-colors">Planos</a>
              <a href="#como-funciona" className="text-foreground hover:text-primary transition-colors">Como Funciona</a>
              <a href="#sobre" className="text-foreground hover:text-primary transition-colors">Sobre</a>
              <a href="#contato" className="text-foreground hover:text-primary transition-colors">Contato</a>
            </div>
            <Button 
              className="bg-primary hover:bg-primary/90"
              onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+atrav%C3%A9s+do+site+e+gostaria+de+mudar+meu+corpo+atrav%C3%A9s+da+consultoria+de+treino+e+dieta', '_blank')}
            >
              Começar Agora
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="text-primary border-primary">
                  Consultoria Online Especializada
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Treino + Dieta{' '}
                  <span className="text-primary">100% Individualizados</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Transforme seu corpo com protocolos personalizados, suporte individual no WhatsApp 
                  e acompanhamento profissional. Resultados reais em até 72 horas.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
                  onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+atrav%C3%A9s+do+site+e+gostaria+de+mudar+meu+corpo+atrav%C3%A9s+da+consultoria+de+treino+e+dieta', '_blank')}
                >
                  Comece agora sua transformação
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-6"
                  onClick={scrollToTransformacoes}
                >
                  Ver Resultados
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={logoImage} 
                alt="Consultoria Gil - Logo" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nossos Diferenciais</h2>
            <p className="text-xl text-muted-foreground">
              Tudo que você precisa para alcançar seus objetivos
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Protocolo de Treino Periodizado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Treino 100% individualizado e periodizado baseado em seus objetivos e limitações.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Apple className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Protocolo de Dieta Individualizado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Plano alimentar personalizado considerando suas preferências e restrições.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Suporte Individual no WhatsApp</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Acompanhamento direto e tira-dúvidas em tempo real via WhatsApp.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <RefreshCw className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Feedbacks após 15 dias</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ajustes finos no treino e dieta baseados na sua evolução.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <PlayCircle className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Correção de Exercícios</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Biblioteca de vídeos e correção na execução dos exercícios.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Resultados Garantidos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Metodologia comprovada com centenas de transformações reais.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Antes e Depois */}
      <section id="transformacoes" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Transformações Reais</h2>
            <p className="text-xl text-muted-foreground">
              Veja os resultados dos nossos alunos
            </p>
          </div>
          
          {/* Carrossel de Transformações */}
          <div className="relative max-w-6xl mx-auto">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(transformacoes.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                      {transformacoes.slice(slideIndex * 3, slideIndex * 3 + 3).map((image, index) => (
                        <Card key={slideIndex * 3 + index} className="overflow-hidden">
                          <CardContent className="p-0">
                            <img 
                              src={image} 
                              alt={`Transformação ${slideIndex * 3 + index + 1} - Antes e Depois`} 
                              className="w-full h-80 object-cover"
                            />
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Botões de Navegação */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
            
            {/* Indicadores */}
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: Math.ceil(transformacoes.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-primary' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Planos de Consultoria</h2>
            <p className="text-xl text-muted-foreground">
              Escolha o plano ideal para sua transformação
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">Mensal</CardTitle>
                <CardDescription>Ideal para começar</CardDescription>
                <div className="text-3xl font-bold text-primary">R$ 96</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Protocolo de treino personalizado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Dieta individualizada</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Suporte no WhatsApp</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+através+do+site+e+gostaria+de+mudar+meu+corpo+através+da+consultoria+de+treino+e+dieta+no+plano+mensal+de+96+reais', '_blank')}
                >
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">Bimestral</CardTitle>
                <CardDescription>Compromisso de 2 meses</CardDescription>
                <div className="text-3xl font-bold text-primary">R$ 168</div>
                <div className="text-sm text-muted-foreground">R$ 84/mês</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Tudo do plano mensal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>1 reavaliação completa</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Desconto de 12%</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+através+do+site+e+gostaria+de+mudar+meu+corpo+através+da+consultoria+de+treino+e+dieta+no+plano+bimestral+de+168+reais', '_blank')}
                >
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>

            <Card className="relative border-primary">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Mais Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">Trimestral</CardTitle>
                <CardDescription>Melhor custo-benefício</CardDescription>
                <div className="text-3xl font-bold text-primary">R$ 230</div>
                <div className="text-sm text-muted-foreground">R$ 76.67/mês</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Tudo dos planos anteriores</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>2 reavaliações completas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Desconto de 20%</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+através+do+site+e+gostaria+de+mudar+meu+corpo+através+da+consultoria+de+treino+e+dieta+no+plano+trimestral+de+230+reais', '_blank')}
                >
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">Semestral</CardTitle>
                <CardDescription>Foco em resultados a longo prazo</CardDescription>
                <div className="text-3xl font-bold text-primary">R$ 489</div>
                <div className="text-sm text-muted-foreground">R$ 81.50/mês</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Tudo dos planos anteriores</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>4 reavaliações completas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Desconto de 25%</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+através+do+site+e+gostaria+de+mudar+meu+corpo+através+da+consultoria+de+treino+e+dieta+no+plano+semestral+de+489+reais', '_blank')}
                >
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">Anual</CardTitle>
                <CardDescription>Transformação completa</CardDescription>
                <div className="text-3xl font-bold text-primary">R$ 780</div>
                <div className="text-sm text-muted-foreground">R$ 65/mês</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Tudo dos planos anteriores</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Acompanhamento VIP</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Desconto de 35%</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => window.open('https://wa.me/5551999655004?text=Oii+Gil,+vim+através+do+site+e+gostaria+de+mudar+meu+corpo+através+da+consultoria+de+treino+e+dieta+no+plano+anual+de+780+reais', '_blank')}
                >
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Como Funciona a Consultoria</h2>
            <p className="text-xl text-muted-foreground">
              Processo simples em 5 etapas
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-5 gap-8">
              {[
                { step: "01", title: "Confirmação da compra", desc: "Escolha seu plano e finalize o pagamento" },
                { step: "02", title: "Definir data de início", desc: "Agendamos o início da sua consultoria" },
                { step: "03", title: "Responder ao formulário", desc: "Preencha o questionário detalhado" },
                { step: "04", title: "Enviar fotos de avaliação", desc: "Envie suas fotos para análise corporal" },
                { step: "05", title: "Receber protocolos", desc: "Receba seu treino e dieta personalizados" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <p className="text-lg font-semibold text-primary">
                Receba seus protocolos em até 72 horas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={aboutImage} 
                alt="Sobre o Consultor" 
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl font-bold mb-4">Sobre a Consultoria</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Nossa consultoria é especializada em transformações corporais através de protocolos 
                  científicos e individualizados. Com mais de 5 anos de experiência e centenas de 
                  alunos transformados, oferecemos um método comprovado que combina treino periodizado, 
                  nutrição estratégica e acompanhamento personalizado.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-primary" />
                  <span>Mais de 500 transformações realizadas</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-primary" />
                  <span>Metodologia baseada em evidências científicas</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-primary" />
                  <span>Acompanhamento personalizado e humanizado</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-primary" />
                  <span>Resultados mensuráveis e sustentáveis</span>
                </div>
              </div>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                onClick={() => window.open('https://www.instagram.com/consultoria_gil?igsh=bGMya2o1ajlyZmdp', '_blank')}
              >
                Conhecer Mais
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Entre em Contato</h2>
            <p className="text-xl text-muted-foreground">
              Tire suas dúvidas ou comece sua transformação agora
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="p-8">
              <CardHeader>
                <CardTitle>Envie uma Mensagem</CardTitle>
                <CardDescription>
                  Preencha o formulário e entraremos em contato em breve
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Seu nome" />
                  <Input placeholder="Seu email" type="email" />
                </div>
                <Input placeholder="Assunto" />
                <Textarea placeholder="Sua mensagem" rows={4} />
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Enviar Mensagem
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="p-6">
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">WhatsApp</h3>
                      <p className="text-muted-foreground">(11) 99999-9999</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">contato@fitconsult.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-primary text-primary-foreground">
                <CardContent>
                  <h3 className="text-xl font-bold mb-4">Pronto para Começar?</h3>
                  <p className="mb-6">
                    Clique no botão abaixo e inicie sua transformação hoje mesmo!
                  </p>
                  <Button variant="secondary" size="lg" className="w-full">
                    Falar no WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-2xl font-bold mb-4">Consultoria Gil</div>
            <p className="text-background/80 mb-6">
              Transformando vidas através de treino e dieta individualizados
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <a href="#home" className="text-background/80 hover:text-background transition-colors">Início</a>
              <a href="#planos" className="text-background/80 hover:text-background transition-colors">Planos</a>
              <a href="#como-funciona" className="text-background/80 hover:text-background transition-colors">Como Funciona</a>
              <a href="#sobre" className="text-background/80 hover:text-background transition-colors">Sobre</a>
              <a href="#contato" className="text-background/80 hover:text-background transition-colors">Contato</a>
            </div>
            <p className="text-background/60 text-sm">
              © 2024 FitConsult. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
