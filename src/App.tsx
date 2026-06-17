import { useState, useEffect, useRef, type ReactNode } from 'react';
import {
  Menu,
  X,
  Phone,
  Instagram,
  Mail,
  ChevronDown,
  ChevronRight,
  Heart,
  Brain,
  Users,
  Sparkles,
  Shield,
  ArrowRight,
  MessageCircle,
  Clock,
  Video,
  BookOpen,
  CheckCircle,
  Star,
  Activity,
} from 'lucide-react';

// ─── Intersection Observer Hook ───
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// ─── Animated Section Wrapper ───
function AnimatedSection({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── WhatsApp Link ───
const WHATSAPP_NUMBER = '5511957788040';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Gostaria de agendar uma consulta de psicoterapia.'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const NAV_HEIGHT = 64; // px — matches h-16

// ─── Navigation ───
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      {/* ── Bar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'bg-white shadow-[0_1px_0_rgba(0,0,0,0.07)]'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            <a
              href="#inicio"
              onClick={close}
              className="font-serif text-xl md:text-2xl font-semibold text-neutral-900 tracking-tight"
            >
              Fernanda Lima
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-neutral-900 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-colors duration-200"
            >
              Agendar Consulta
            </a>

            <button
              onClick={() => setIsOpen((v) => !v)}
              className="md:hidden p-2 text-neutral-700"
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile overlay — sibling of nav, never a child ── */}
      <div
        aria-hidden={!isOpen}
        className={`md:hidden fixed inset-0 bg-white z-40 flex flex-col transition-all duration-300 ease-in-out ${
          isOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-2'
        }`}
        style={{ top: NAV_HEIGHT }}
      >
        <div className="flex flex-col items-center justify-center flex-1 gap-7 pb-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="text-xl font-medium text-neutral-800 hover:text-neutral-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-2 inline-flex items-center gap-2 bg-neutral-900 text-white text-sm font-medium px-7 py-3.5 rounded-full hover:bg-neutral-800 transition-colors"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </>
  );
}

// ─── Hero Section ───
function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-neutral-50"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <div className="section-container relative z-10 py-32 md:py-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white border border-neutral-200 rounded-full px-4 py-1.5 mb-8 shadow-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-neutral-600">
              Atendimento online disponível
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-neutral-900 leading-[1.1] tracking-tight mb-6">
            Terapia não tem que ser
            <br />
            só falar e o terapeuta ouvir.
          </h1>

          <p className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-xl mb-10">
            Aqui nós trabalhamos juntos com foco em metas e mudanças reais.
            Através da Terapia Cognitivo-Comportamental, você desenvolve
            estratégias práticas para lidar com desafios emocionais e construir
            transformações duradouras.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-neutral-900 text-white font-medium px-7 py-3.5 rounded-full hover:bg-neutral-800 transition-all duration-200 hover:shadow-lg hover:shadow-neutral-900/10"
            >
              Agendar minha consulta
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 text-neutral-600 font-medium px-7 py-3.5 rounded-full border border-neutral-200 hover:border-neutral-300 hover:bg-white transition-all duration-200"
            >
              Conheça meu trabalho
            </a>
          </div>

          {/* Differentials */}
          <div className="mt-16 flex flex-wrap gap-x-12 gap-y-4">
            {[
              { label: 'Terapia Cognitivo-Comportamental' },
              { label: 'Atendimento Online' },
              { label: 'Baseado em Evidências Científicas' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-neutral-400" />
                  <span className="text-sm font-medium text-neutral-700">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── About Section ───
function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-white">
      <div className="section-container">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
          <AnimatedSection className="md:col-span-2">
            <div className="relative">
              <div className="aspect-square bg-neutral-100 rounded-2xl overflow-hidden">
                <img
                  src="/WhatsApp_Image_2026-06-14_at_12.36.51.jpeg"
                  alt="Fernanda Lima — Psicóloga"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-neutral-200 rounded-2xl -z-10" />
            </div>
          </AnimatedSection>

          <AnimatedSection className="md:col-span-3" delay={200}>
            <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
              Sobre Mim
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mt-3 mb-6 leading-tight">
              Psicóloga Fernanda Lima
            </h2>
            <div className="space-y-4 text-neutral-500 leading-relaxed">
              <p>
                Sou psicóloga clínica (CRP 06/176790), com especialização em
                Terapia Cognitivo-Comportamental pela PUC-RS e pelo Grupo PBE.
              </p>
              <p>
                Meu trabalho é baseado em evidências científicas e focado em
                ajudar cada pessoa a compreender seus padrões de pensamento,
                emoções e comportamentos, construindo estratégias práticas para
                enfrentar desafios e promover mudanças consistentes.
              </p>
              <p>
                Acredito que o processo terapêutico deve ser personalizado,
                respeitando a individualidade, a história e os objetivos de
                cada paciente.
              </p>
              <p>
                Atendo exclusivamente de forma online, proporcionando conforto,
                acessibilidade e flexibilidade para que você cuide da sua saúde
                mental de onde estiver.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                'Terapia Cognitivo-Comportamental',
                'Psicologia Clínica',
                'Atendimento Online',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 bg-neutral-50 border border-neutral-200 rounded-full text-sm text-neutral-600 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ───
function Services() {
  const services = [
    {
      icon: <Brain size={24} />,
      title: 'Psicoterapia Individual',
      description:
        'Atendimento personalizado e colaborativo para identificar padrões de pensamento e comportamento, definir metas terapêuticas e desenvolver estratégias práticas para mudanças consistentes.',
    },
    {
      icon: <Heart size={24} />,
      title: 'Ansiedade e Depressão',
      description:
        'Abordagem estruturada baseada na TCC para lidar com ansiedade generalizada, episódios depressivos, fobias e pânico, com técnicas comprovadas pela ciência.',
    },
    {
      icon: <Users size={24} />,
      title: 'Relacionamentos',
      description:
        'Suporte para questões afetivas, desenvolvimento de habilidades de comunicação, estabelecimento de limites saudáveis e construção de vínculos mais autênticos.',
    },
    {
      icon: <Sparkles size={24} />,
      title: 'Autoconhecimento e Autoestima',
      description:
        'Identificação e ressignificação de crenças limitantes, fortalecimento da autoconfiança e desenvolvimento de uma relação mais respeitosa consigo mesmo.',
    },
    {
      icon: <Activity size={24} />,
      title: 'Transtorno Bipolar',
      description:
        'Acompanhamento psicológico voltado ao manejo emocional, identificação de padrões e desenvolvimento de estratégias para lidar com os desafios do transtorno bipolar.',
    },
    {
      icon: <Shield size={24} />,
      title: 'Transtorno de Personalidade Borderline',
      description:
        'Atendimento com base na Terapia Cognitivo-Comportamental e conhecimentos da Terapia Comportamental Dialética (DBT), auxiliando na regulação emocional, relacionamentos e qualidade de vida.',
    },
  ];

  return (
    <section id="servicos" className="py-24 md:py-32 bg-neutral-50">
      <div className="section-container">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
            Serviços
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mt-3 mb-5 leading-tight">
            Áreas de atuação
          </h2>
          <p className="text-neutral-500 leading-relaxed">
            Atendimento psicológico online baseado na Terapia
            Cognitivo-Comportamental, com foco em resultados terapêuticos e
            estratégias aplicáveis ao seu cotidiano.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 100}>
              <div className="group bg-white rounded-2xl p-8 border border-neutral-100 hover:border-neutral-200 hover:shadow-lg hover:shadow-neutral-200/40 transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center text-white mb-5 group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-semibold text-lg text-neutral-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Benefits Section ───
function Benefits() {
  const benefits = [
    {
      icon: <Shield size={20} />,
      title: 'Estratégias práticas',
      desc: 'Ferramentas baseadas em evidências científicas que você aprende e aplica no seu dia a dia entre as sessões, promovendo mudanças concretas.',
    },
    {
      icon: <Brain size={20} />,
      title: 'Compreensão de padrões',
      desc: 'Identifique seus padrões de pensamento, emoção e comportamento, e aprenda a modificá-los de forma estruturada e intencional.',
    },
    {
      icon: <Users size={20} />,
      title: 'Habilidades de relacionamento',
      desc: 'Desenvolva comunicação assertiva, estabeleça limites saudáveis e construa vínculos mais equilibrados e autênticos.',
    },
    {
      icon: <BookOpen size={20} />,
      title: 'Trabalho colaborativo',
      desc: 'Terapeuta e paciente trabalham juntos com metas claras, definindo objetivos e acompanhando o progresso ao longo do processo.',
    },
    {
      icon: <Heart size={20} />,
      title: 'Regulação emocional',
      desc: 'Aprenda técnicas específicas para lidar com emoções intensas, reduzindo o impacto negativo e aumentando seu repertório de enfrentamento.',
    },
    {
      icon: <Sparkles size={20} />,
      title: 'Mudanças mensuráveis',
      desc: 'Um processo terapêutico orientado a resultados, onde é possível acompanhar evoluções reais e construir transformações duradouras.',
    },
  ];

  return (
    <section id="beneficios" className="py-24 md:py-32 bg-neutral-900">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <AnimatedSection>
            <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
              Benefícios
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-5 leading-tight">
              O que a terapia pode fazer por você
            </h2>
            <p className="text-neutral-400 leading-relaxed mb-8">
              A Terapia Cognitivo-Comportamental oferece um processo ativo e
              estruturado, focado em desenvolver habilidades, modificar padrões
              e construir estratégias que geram resultados reais e
              mensuráveis.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-white font-medium border-b border-neutral-600 pb-1 hover:border-white transition-colors duration-200"
            >
              Iniciar processo terapêutico
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="space-y-5">
              {benefits.map((b, i) => (
                <div
                  key={b.title}
                  className="flex gap-4 items-start p-4 rounded-xl hover:bg-neutral-800/50 transition-colors duration-200"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{b.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── How It Works Section ───
function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Primeiro contato',
      desc: 'Entre em contato pelo WhatsApp e agende sua primeira sessão. É simples e rápido.',
    },
    {
      num: '02',
      title: 'Avaliação inicial',
      desc: 'Na primeira sessão, entenderemos suas necessidades e traçaremos juntos os objetivos terapêuticos.',
    },
    {
      num: '03',
      title: 'Plano personalizado',
      desc: 'Desenvolvemos um plano terapêutico adaptado à sua realidade, com técnicas baseadas em evidências.',
    },
    {
      num: '04',
      title: 'Sessões semanais',
      desc: 'Sessões de 50 minutos por videoconferência, com estratégias práticas para aplicar no seu dia a dia.',
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="section-container">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
            Como funciona
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mt-3 mb-5 leading-tight">
            O caminho até o bem-estar
          </h2>
          <p className="text-neutral-500 leading-relaxed">
            O processo terapêutico é simples, acolhedor e estruturado para que
            você se sinta seguro em cada etapa.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={step.num} delay={i * 120}>
              <div className="relative text-center">
                <div className="text-5xl font-serif font-bold text-neutral-100 mb-4">
                  {step.num}
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials Section ───
function Testimonials() {
  const testimonials = [
    {
      text: 'A Fernanda me ajudou a entender meus padrões de pensamento e a desenvolver estratégias reais para lidar com a ansiedade. É uma terapia ativa, onde você se sente protagonista do processo.',
      name: 'Mariana S.',
      detail: 'Paciente há 1 ano',
    },
    {
      text: 'Eu estava cética sobre terapia online, mas a experiência superou todas as minhas expectativas. O processo é muito focado e estruturado — a cada sessão, saio com ferramentas práticas para aplicar na minha rotina.',
      name: 'Carla R.',
      detail: 'Paciente há 8 meses',
    },
    {
      text: 'Depois de anos evitando buscar ajuda, encontrei uma psicóloga que trabalha de forma colaborativa e com metas claras. O progresso é visível e consistente. Recomendo para quem busca mudanças reais.',
      name: 'Rafael M.',
      detail: 'Paciente há 6 meses',
    },
  ];

  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-neutral-50">
      <div className="section-container">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
            Depoimentos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mt-3 mb-5 leading-tight">
            O que dizem sobre mim
          </h2>
          <p className="text-neutral-500 leading-relaxed">
            Relatos de pessoas que confiaram no processo terapêutico e
            construíram mudanças concretas.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 150}>
              <div className="bg-white rounded-2xl p-8 border border-neutral-100 h-full flex flex-col">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="fill-neutral-900 text-neutral-900"
                    />
                  ))}
                </div>
                <p className="text-neutral-600 leading-relaxed text-sm flex-1 mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-neutral-900 text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    {t.detail}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ───
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Qual o valor da sessão?',
      a: 'Os valores variam de acordo com o tipo de atendimento e frequência. Entre em contato pelo WhatsApp para receber informações detalhadas sobre os investimentos.',
    },
    {
      q: 'Aceita planos de saúde?',
      a: 'Atendo de forma particular, mas forneço recibo para reembolso junto ao seu plano de saúde, caso ele ofereça essa possibilidade. Verifique com seu convênio as condições de reembolso.',
    },
    {
      q: 'Como funciona a terapia online?',
      a: 'As sessões são realizadas por videoconferência em um ambiente seguro e confidencial. Você precisa apenas de um dispositivo com câmera e conexão estável com a internet. A qualidade e a eficácia são as mesmas do atendimento presencial.',
    },
    {
      q: 'Qual a duração e frequência das sessões?',
      a: 'Cada sessão dura aproximadamente 50 minutos e as consultas acontecem semanalmente. Essa frequência é importante para manter a continuidade e o progresso do processo terapêutico.',
    },
    {
      q: 'Preciso de encaminhamento médico?',
      a: 'Não é necessário encaminhamento médico para iniciar a psicoterapia. No entanto, em alguns casos específicos, posso solicitar uma avaliação médica complementar para garantir o melhor cuidado.',
    },
    {
      q: 'A terapia é sigilosa?',
      a: 'Sim. O sigilo profissional é um princípio ético fundamental da psicologia. Tudo o que é compartilhado nas sessões é estritamente confidencial, salvo situações previstas em lei.',
    },
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-white">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
              FAQ
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mt-3 mb-5 leading-tight">
              Perguntas frequentes
            </h2>
            <p className="text-neutral-500 leading-relaxed">
              Tire suas principais dúvidas sobre o processo terapêutico.
            </p>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="border border-neutral-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-neutral-50 transition-colors duration-200"
                  >
                    <span className="font-medium text-neutral-900 pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-neutral-400 shrink-0 transition-transform duration-200 ${
                        openIndex === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === i
                        ? 'max-h-60 opacity-100'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="px-6 pb-5 text-sm text-neutral-500 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ───
function CTA() {
  return (
    <section className="py-24 md:py-32 bg-neutral-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/[0.02] rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/[0.02] rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="section-container relative z-10">
        <AnimatedSection className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
            Comece agora
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-5 leading-tight">
            Mudanças reais começam
            <br />
            com o primeiro passo
          </h2>
          <p className="text-neutral-400 leading-relaxed mb-10">
            A terapia pode ajudar você a compreender padrões, desenvolver novas
            habilidades e construir estratégias para enfrentar os desafios da
            vida com mais equilíbrio e confiança.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-white text-neutral-900 font-medium px-8 py-4 rounded-full hover:bg-neutral-100 transition-all duration-200 hover:shadow-lg hover:shadow-white/10"
          >
            <MessageCircle size={18} />
            Agendar pelo WhatsApp
            <ArrowRight
              size={14}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Contact Section ───
function Contact() {
  return (
    <section id="contato" className="py-24 md:py-32 bg-neutral-50">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <AnimatedSection>
            <span className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
              Contato
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 mt-3 mb-5 leading-tight">
              Vamos conversar
            </h2>
            <p className="text-neutral-500 leading-relaxed mb-10">
              Estou disponível para agendar sua consulta inicial e responder
              qualquer dúvida sobre o processo terapêutico. Entre em contato
              pelo canal que for mais conveniente para você.
            </p>

            <div className="space-y-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-200">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="font-medium text-neutral-900">WhatsApp</div>
                  <div className="text-sm text-neutral-500">
                    (11) 95778-8040
                  </div>
                </div>
                <ChevronRight
                  size={16}
                  className="text-neutral-300 ml-auto group-hover:text-neutral-500 group-hover:translate-x-0.5 transition-all"
                />
              </a>

              <a
                href="https://instagram.com/_afernandalima"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-200">
                  <Instagram size={20} />
                </div>
                <div>
                  <div className="font-medium text-neutral-900">Instagram</div>
                  <div className="text-sm text-neutral-500">
                    @_afernandalima
                  </div>
                </div>
                <ChevronRight
                  size={16}
                  className="text-neutral-300 ml-auto group-hover:text-neutral-500 group-hover:translate-x-0.5 transition-all"
                />
              </a>

              <a
                href="mailto:fernandalima.psic@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-200">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="font-medium text-neutral-900">E-mail</div>
                  <div className="text-sm text-neutral-500">
                    fernandalima.psic@gmail.com
                  </div>
                </div>
                <ChevronRight
                  size={16}
                  className="text-neutral-300 ml-auto group-hover:text-neutral-500 group-hover:translate-x-0.5 transition-all"
                />
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-neutral-200 shadow-sm">
              <h3 className="font-semibold text-lg text-neutral-900 mb-2">
                Informações profissionais
              </h3>
              <p className="text-sm text-neutral-500 mb-8">
                Dados para verificação e transparência profissional.
              </p>

              <div className="space-y-5">
                {[
                  {
                    icon: <CheckCircle size={16} />,
                    label: 'Registro CRP',
                    value: '06/176790',
                  },
                  {
                    icon: <Clock size={16} />,
                    label: 'Horário de atendimento',
                    value: 'Seg a Sex, 8h às 20h',
                  },
                  {
                    icon: <Video size={16} />,
                    label: 'Modalidade',
                    value: 'Exclusivamente online',
                  },
                  {
                    icon: <BookOpen size={16} />,
                    label: 'Formação',
                    value: 'PUC-RS e Grupo PBE',
                  },
                ].map((info) => (
                  <div key={info.label} className="flex items-center gap-3">
                    <div className="text-neutral-400">{info.icon}</div>
                    <div>
                      <div className="text-xs text-neutral-400">
                        {info.label}
                      </div>
                      <div className="text-sm font-medium text-neutral-900">
                        {info.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-neutral-900 text-white font-medium px-6 py-3.5 rounded-full hover:bg-neutral-800 transition-colors duration-200"
              >
                <MessageCircle size={16} />
                Agendar consulta
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="section-container py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="font-serif text-xl font-semibold text-white mb-3">
              Fernanda Lima
            </div>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              Psicóloga clínica com atuação baseada na Terapia
              Cognitivo-Comportamental e em evidências científicas.
            </p>
          </div>

          <div>
            <div className="font-medium text-white text-sm mb-4">
              Links rápidos
            </div>
            <div className="space-y-2.5">
              {[
                { label: 'Sobre', href: '#sobre' },
                { label: 'Serviços', href: '#servicos' },
                { label: 'Benefícios', href: '#beneficios' },
                { label: 'Depoimentos', href: '#depoimentos' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contato', href: '#contato' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-medium text-white text-sm mb-4">Contato</div>
            <div className="space-y-2.5 text-sm text-neutral-500">
              <p>CRP: 06/176790</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-300 transition-colors"
              >
                (11) 95778-8040
              </a>
              <p>fernandalima.psic@gmail.com</p>
            </div>
            <div className="flex gap-3 mt-5">
              <a
                href="https://instagram.com/_afernandalima"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-neutral-800 rounded-lg flex items-center justify-center text-neutral-400 hover:bg-neutral-700 hover:text-white transition-all duration-200"
              >
                <Instagram size={16} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-neutral-800 rounded-lg flex items-center justify-center text-neutral-400 hover:bg-neutral-700 hover:text-white transition-all duration-200"
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:fernandalima.psic@gmail.com"
                className="w-9 h-9 bg-neutral-800 rounded-lg flex items-center justify-center text-neutral-400 hover:bg-neutral-700 hover:text-white transition-all duration-200"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-600">
            &copy; 2026 Fernanda Lima — Todos os direitos reservados.
          </p>
          <p className="text-xs text-neutral-600 text-center md:text-right max-w-md">
            Este site não substitui uma consulta médica. Em caso de emergência,
            procure ajuda profissional imediatamente.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Floating Button ───
function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 hover:scale-105 transition-all duration-200"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}

// ─── Main App ───
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Benefits />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
