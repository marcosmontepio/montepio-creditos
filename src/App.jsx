
import React, { useState, useEffect } from 'react';
import {
  Calculator, Zap, CheckCircle2, ArrowRight,
  Menu, X, ChevronRight, Smartphone, MessageCircle,
  CreditCard, Info, FileText, ShieldAlert, HelpCircle,
  Building2, UserCheck, Briefcase, Wallet, Share2, Globe
} from 'lucide-react';

const Brand = ({ dark = false }) => (
  <a href="#" aria-label="Hubcred - início" className="flex items-center gap-3 shrink-0">
    <img src="/logo-hubcred.png" alt="Hubcred" className="w-12 h-12 rounded-xl" />
    <span className={`text-2xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-[#030D38]'}`}>
      Hub<span className={dark ? 'text-[#00E58A]' : 'text-emerald-700'}>cred</span>
    </span>
  </a>
);

const HubeCredLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSimulatorVisible, setIsSimulatorVisible] = useState(false);
  const [loanAmount, setLoanAmount] = useState(5000);
  const [installments, setInstallments] = useState(24);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [formStep, setFormStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activePage, setActivePage] = useState(null);

  const [formData, setFormData] = useState({
    perfil: 'Pessoa Física',
    objetivo: 'Quitar Dívidas',
    renda: '',
    nome: '',
    cpf: '',
    email: '',
    telefone: ''
  });

  useEffect(() => {
    const monthlyRate = 0.0289;
    const payment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, installments)) /
      (Math.pow(1 + monthlyRate, installments) - 1);

    setMonthlyPayment(payment.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }));
  }, [loanAmount, installments]);

  useEffect(() => {
    const simulator = document.getElementById('simulador');
    if (!simulator || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsSimulatorVisible(entry.isIntersecting);
    }, { threshold: 0 });

    observer.observe(simulator);
    return () => observer.disconnect();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setFormStep(prev => prev + 1);
  const prevStep = () => setFormStep(prev => prev - 1);

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const data = {
      ...formData,
      valor_simulado: `R$ ${loanAmount}`,
      prazo_simulado: `${installments}x`,
      parcela_estimada: monthlyPayment,
      mensagem: `Nova solicitação de crédito. Perfil: ${formData.perfil}, Valor: R$ ${loanAmount}, Prazo: ${installments}x`
    };

    try {
      const response = await fetch("https://formspree.io/f/xppryabj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert("Ocorreu um erro ao enviar. Por favor, tente novamente.");
      }
    } catch (error) {
      alert("Erro de conexão. Verifique sua internet.");
    }
  };

  const pagesContent = {
    sobre: {
      title: "Sobre a Hubcred",
      icon: <Info className="text-emerald-500" />,
      content: (
        <div className="space-y-4">
          <p className="font-bold text-lg">
            Conectando você ao capital que impulsiona sonhos.
          </p>
          <p>
            A Hubcred atua como correspondente bancário especializado em crédito inteligente.
            Nossa missão é simplificar o acesso ao dinheiro, eliminando a burocracia excessiva
            e oferecendo soluções financeiras para diferentes perfis.
          </p>
          <p>
            Seja para organizar o fluxo de caixa de uma empresa ou a vida financeira pessoal,
            buscamos oferecer agilidade e transparência.
          </p>
        </div>
      )
    },
    privacidade: {
      title: "Privacidade e Dados",
      icon: <ShieldAlert className="text-emerald-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Proteção dos seus dados.</p>
          <p>
            As informações fornecidas no formulário são utilizadas para o atendimento
            e encaminhamento da solicitação de crédito.
          </p>
        </div>
      )
    },
    termos: {
      title: "Termos de Uso",
      icon: <FileText className="text-emerald-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Condições do Serviço.</p>
          <p>
            As simulações são estimativas. A aprovação final depende da análise de crédito,
            das condições da instituição financeira e da validação de documentos.
          </p>
        </div>
      )
    },
    faq: {
      title: "Dúvidas Frequentes",
      icon: <HelpCircle className="text-emerald-500" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="font-bold text-[#030D38]">
              Negativados podem solicitar?
            </p>
            <p className="text-sm text-slate-600">
              Sim! A disponibilidade de crédito depende da análise do perfil.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-[#030D38]">
              Qual o prazo de liberação?
            </p>
            <p className="text-sm text-slate-600">
              O prazo depende da aprovação, assinatura digital e condições da instituição financeira.
            </p>
          </div>
        </div>
      )
    }
  };

  const inputClass = "w-full min-w-0 max-w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all";

  const primaryButton = "bg-gradient-to-r from-[#00CFC0] to-[#00E58A] text-[#030D38] font-bold hover:brightness-110 transition-all";

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#030D38] overflow-x-hidden">

      {/* MODAIS INSTITUCIONAIS */}
      {activePage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#071846]/80 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-[#071846] p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                {pagesContent[activePage].icon}
                <h3 className="text-xl font-bold">
                  {pagesContent[activePage].title}
                </h3>
              </div>
              <button onClick={() => setActivePage(null)} className="p-2 rounded-full">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto text-slate-600">
              {pagesContent[activePage].content}
            </div>
            <div className="p-6 bg-slate-50 border-t text-right">
              <button onClick={() => setActivePage(null)} className="bg-[#071846] text-white px-6 py-2 rounded-xl font-bold">
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP */}
      <a
        href="https://wa.me/5561947573740"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Atendimento via WhatsApp"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] bg-emerald-500 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-all ${isSimulatorVisible ? 'hidden sm:flex' : 'flex'}`}
      >
        <MessageCircle size={32} />
      </a>

      {/* CABEÇALHO */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <Brand />

          <div className="hidden md:flex items-center gap-8">
            <a href="#solucoes" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
              Soluções
            </a>
            <a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
              Como Funciona
            </a>
            <a href="#simulador" className={`${primaryButton} px-6 py-2.5 rounded-full text-sm shadow-md`}>
              Simular Agora
            </a>
          </div>

          <button
            aria-label="Abrir menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-600"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 absolute w-full">
            <div className="px-4 py-6 space-y-4">
              <a href="#solucoes" onClick={() => setIsMenuOpen(false)} className="block font-medium text-slate-600 py-2">
                Soluções
              </a>
              <a href="#como-funciona" onClick={() => setIsMenuOpen(false)} className="block font-medium text-slate-600 py-2">
                Como Funciona
              </a>
              <a href="#simulador" onClick={() => setIsMenuOpen(false)} className={`${primaryButton} block w-full text-center py-3 rounded-xl`}>
                Simular Agora
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* BANNER PRINCIPAL */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden bg-gradient-to-br from-[#030D38] via-[#071846] to-[#064B50]">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#00CFC0] rounded-bl-full opacity-10 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-semibold">
              <Zap size={16} className="shrink-0" />
              <span>Correspondente Bancário Especializado</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight text-white">
              O capital que <br />
              <span className="text-[#00E58A]">você precisa,</span><br />
              sem burocracia.
            </h1>

            <p className="text-lg text-slate-200 max-w-xl leading-relaxed">
              Soluções de crédito sob medida para Negativados, MEI,
              Empresas LTDA e Pessoas Físicas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#simulador" className={`${primaryButton} flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-lg shadow-xl`}>
                Simular meu Crédito
                <ArrowRight size={22} />
              </a>
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Equipe de atendimento financeiro"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 left-2 sm:-left-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-3 rounded-full shrink-0">
                  <CheckCircle2 className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#030D38]">
                    Crédito para Negativados
                  </p>
                  <p className="text-xs text-slate-500">
                    Análise flexível e humana
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section id="solucoes" className="py-16 sm:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Para quem é a Hubcred?
            </h2>
            <p className="text-slate-600">
              Conheça as soluções de crédito para o seu perfil.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <UserCheck className="text-emerald-500" />,
                title: "Negativados",
                desc: "Crédito recuperador para quem precisa de um novo começo.",
                color: "bg-emerald-50"
              },
              {
                icon: <Briefcase className="text-emerald-500" />,
                title: "MEI",
                desc: "Capital de giro para impulsionar seu pequeno negócio.",
                color: "bg-cyan-50"
              },
              {
                icon: <Building2 className="text-emerald-500" />,
                title: "Empresas LTDA",
                desc: "Linhas de expansão e fluxo de caixa para empresas.",
                color: "bg-slate-50"
              },
              {
                icon: <Wallet className="text-emerald-500" />,
                title: "Pessoa Física",
                desc: "Empréstimos pessoais para suas necessidades.",
                color: "bg-teal-50"
              }
            ].map((item, idx) => (
              <div key={idx} className={`${item.color} p-8 rounded-3xl border border-transparent hover:border-emerald-300 hover:shadow-lg transition-all group`}>
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMULADOR RESPONSIVO */}
      <section id="simulador" className="py-14 sm:py-24 px-3 sm:px-4 bg-slate-50 scroll-mt-20">
        <div className="max-w-6xl mx-auto w-full min-w-0">

          <div className="bg-[#071846] rounded-3xl sm:rounded-[3rem] shadow-2xl overflow-hidden border border-slate-800 w-full min-w-0 grid grid-cols-1 lg:grid-cols-2">

            <div className="min-w-0 p-4 sm:p-8 lg:p-12 xl:p-16 bg-[#030D38] text-white">

              <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
                Simule seu Capital
              </h2>

              <div className="space-y-8 sm:space-y-10">

                <div className="space-y-4">
                  <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between min-w-0">

                    <label htmlFor="loan-amount" className="font-medium opacity-90">
                      Valor do Crédito
                    </label>

                    <span className="font-bold text-xl sm:text-2xl text-emerald-400 tabular-nums whitespace-nowrap">
                      R$ {loanAmount.toLocaleString('pt-BR')}
                    </span>
                  </div>

                  <input
                    id="loan-amount"
                    type="range"
                    min="1000"
                    max="100000"
                    step="500"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="block w-full min-w-0 max-w-full h-6 sm:h-3 cursor-pointer accent-emerald-400"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between min-w-0">

                    <label htmlFor="loan-term" className="font-medium opacity-90">
                      Prazo de Pagamento
                    </label>

                    <span className="font-bold text-xl sm:text-2xl text-emerald-400 tabular-nums whitespace-nowrap">
                      {installments}x
                    </span>
                  </div>

                  <input
                    id="loan-term"
                    type="range"
                    min="6"
                    max="60"
                    step="6"
                    value={installments}
                    onChange={(e) => setInstallments(Number(e.target.value))}
                    className="block w-full min-w-0 max-w-full h-6 sm:h-3 cursor-pointer accent-emerald-400"
                  />
                </div>

                <div className="bg-[#071846] min-w-0 w-full p-4 sm:p-6 xl:p-8 rounded-2xl border border-slate-800 text-center">

                  <p className="text-sm opacity-80 mb-2">Parcela estimada:</p>

                  <p
                    aria-live="polite"
                    className="text-[clamp(1.5rem,6.5vw,3rem)] lg:text-[clamp(1.5rem,3vw,3rem)] leading-tight font-black text-emerald-400 tabular-nums whitespace-nowrap"
                  >
                    {monthlyPayment}
                  </p>

                  <p className="text-xs mt-4 opacity-70">
                    Simulação a 2,89% ao mês. Sujeita à análise de crédito.
                  </p>

                </div>
              </div>
            </div>

            {/* FORMULÁRIO */}
            <div className="min-w-0 p-4 sm:p-8 lg:p-12 xl:p-16 bg-white">

              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-8">

                  <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                    <h3 className="text-2xl font-bold">Solicitação</h3>
                    <div className="flex gap-2">
                      {[1, 2, 3].map(step => (
                        <div
                          key={step}
                          className={`h-2 w-6 sm:w-8 rounded-full transition-all ${formStep >= step ? 'bg-emerald-500' : 'bg-slate-200'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {formStep === 1 && (
                    <div className="space-y-6">

                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">
                          Seu Perfil
                        </label>
                        <select
                          value={formData.perfil}
                          onChange={(e) => handleInputChange('perfil', e.target.value)}
                          className={inputClass}
                        >
                          <option>Pessoa Física</option>
                          <option>Negativado</option>
                          <option>MEI</option>
                          <option>Empresa LTDA</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">
                          Renda Mensal
                        </label>
                        <input
                          required
                          type="text"
                          inputMode="decimal"
                          placeholder="R$ 0.000,00"
                          value={formData.renda}
                          onChange={(e) => handleInputChange('renda', e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          if (e.currentTarget.form.reportValidity()) nextStep();
                        }}
                        className="w-full bg-[#071846] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#123065] transition-all flex items-center justify-center gap-2"
                      >
                        Próximo Passo <ChevronRight size={20} />
                      </button>

                    </div>
                  )}

                  {formStep === 2 && (
                    <div className="space-y-6">

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Nome Completo
                          </label>

                          <input
                            required
                            type="text"
                            placeholder="Ex: João Silva"
                            value={formData.nome}
                            onChange={(e) => handleInputChange('nome', e.target.value)}
                            className={inputClass}
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">
                            CPF/CNPJ
                          </label>

                          <input
                            required
                            type="text"
                            inputMode="numeric"
                            placeholder="000.000.000-00"
                            value={formData.cpf}
                            onChange={(e) => handleInputChange('cpf', e.target.value)}
                            className={inputClass}
                          />
                        </div>

                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">
                          E-mail
                        </label>

                        <input
                          required
                          type="email"
                          placeholder="seu@email.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">

                        <button
                          type="button"
                          onClick={prevStep}
                          className="w-full sm:flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold"
                        >
                          Voltar
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            if (e.currentTarget.form.reportValidity()) nextStep();
                          }}
                          className="w-full sm:flex-[2] bg-[#071846] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                        >
                          Quase lá <ChevronRight size={20} />
                        </button>

                      </div>
                    </div>
                  )}

                  {formStep === 3 && (
                    <div className="space-y-6">

                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">
                          WhatsApp
                        </label>

                        <input
                          required
                          type="tel"
                          placeholder="(00) 00000-0000"
                          value={formData.telefone}
                          onChange={(e) => handleInputChange('telefone', e.target.value)}
                          className={inputClass}
                        />
                      </div>

                      <label className="flex items-start gap-3 py-4">
                        <input
                          type="checkbox"
                          required
                          className="mt-1 w-4 h-4 shrink-0 accent-emerald-500"
                        />
                        <span className="text-xs text-slate-500 leading-relaxed">
                          Autorizo a análise de crédito e o contato via WhatsApp
                          para atendimento da minha solicitação.
                        </span>
                      </label>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={prevStep}
                          className="w-full sm:flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold"
                        >
                          Voltar
                        </button>

                        <button
                          type="submit"
                          className={`${primaryButton} w-full sm:flex-[2] py-4 rounded-2xl flex items-center justify-center gap-2`}
                        >
                          Finalizar Pedido <CheckCircle2 size={20} />
                        </button>
                      </div>

                    </div>
                  )}

                </form>

              ) : (

                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 min-h-80">

                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={48} />
                  </div>

                  <h3 className="text-3xl font-bold">
                    Solicitação Enviada!
                  </h3>

                  <p className="text-slate-600 max-w-xs">
                    Recebemos sua solicitação.
                    <br /><br />
                    <strong className="text-[#030D38]">
                      Entraremos em contato via WhatsApp em breve.
                    </strong>
                  </p>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormStep(1);
                    }}
                    className="text-emerald-600 font-semibold hover:underline"
                  >
                    Nova Simulação
                  </button>

                </div>

              )}

            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="py-16 sm:py-24 px-4 bg-white scroll-mt-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Jornada de Aprovação
            </h2>
            <p className="text-slate-600">
              Transparência total do início ao fim.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">

            {[
              {
                step: "01",
                title: "Simulação",
                desc: "Escolha o valor e o prazo ideal para sua realidade.",
                icon: <Calculator />
              },
              {
                step: "02",
                title: "Análise",
                desc: "Nossa equipe avalia seu perfil.",
                icon: <Smartphone />
              },
              {
                step: "03",
                title: "Liberação",
                desc: "Após aprovação, assinatura digital e liberação do crédito.",
                icon: <CreditCard />
              }
            ].map((item, idx) => (

              <div key={idx} className="flex flex-col items-center text-center space-y-4 group">

                <div className="w-20 h-20 bg-white border-4 border-slate-100 rounded-full flex items-center justify-center shadow-lg group-hover:border-emerald-400 group-hover:text-emerald-600 transition-all">
                  {item.icon}
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">
                    {item.step}
                  </span>

                  <h3 className="text-xl font-bold">{item.title}</h3>

                  <p className="text-slate-600 max-w-xs mx-auto">
                    {item.desc}
                  </p>
                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#030D38] text-white pt-16 sm:pt-20 pb-10 px-4">

        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

            <div className="md:col-span-2 space-y-6">

              <Brand dark />

              <p className="text-slate-400 max-w-sm leading-relaxed">
                Correspondente bancário especializado em soluções de capital
                para quem busca agilidade e taxas justas.
              </p>

              <div className="flex gap-4">
                <a
                  href="https://wa.me/5561947573740"
                  aria-label="WhatsApp"
                  className="p-3 bg-[#071846] rounded-xl hover:bg-[#123065] border border-slate-800"
                >
                  <MessageCircle size={20} className="text-emerald-500" />
                </a>
                <a href="https://www.hubcred.com.br" className="p-3 bg-[#071846] rounded-xl border border-slate-800">
                  <Globe size={20} className="text-slate-400" />
                </a>
              </div>

            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold">Institucional</h4>

              <div className="flex flex-col gap-3 text-slate-400">
                <button onClick={() => setActivePage('sobre')} className="text-left hover:text-emerald-500">
                  Sobre Nós
                </button>

                <button onClick={() => setActivePage('faq')} className="text-left hover:text-emerald-500">
                  FAQ
                </button>

                <button onClick={() => setActivePage('privacidade')} className="text-left hover:text-emerald-500">
                  Privacidade
                </button>

                <button onClick={() => setActivePage('termos')} className="text-left hover:text-emerald-500">
                  Termos de Uso
                </button>
              </div>
            </div>

            <div className="space-y-6">

              <h4 className="text-lg font-bold">Contato</h4>

              <div className="flex flex-col gap-3 text-slate-400">

                <p className="flex items-center gap-2">
                  <Smartphone size={16} />
                  (61) 94757-3740
                </p>

                <p className="flex items-center gap-2 break-all">
                  contato@hubecred.com.br
                </p>

                <div className="text-xs leading-relaxed pt-3 border-t border-slate-800">
                  <p className="font-bold text-slate-300 mb-1">
                    Hube Cred Soluções Financeiras
                  </p>
                  <p>CNPJ: 24.261.708/0001-64</p>
                  <p>Brasília, DF</p>
                </div>

              </div>

            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>
              © {new Date().getFullYear()} Hubcred. Todos os direitos reservados.
            </p>
          </div>

        </div>

      </footer>

    </div>
  );
};

export default HubeCredLanding;
