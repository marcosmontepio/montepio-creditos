import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  ShieldCheck, 
  Zap, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight, 
  Lock, 
  Smartphone,
  MessageCircle,
  Star,
  Users,
  CreditCard,
  Info,
  FileText,
  ShieldAlert,
  HelpCircle,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';

const LoanLandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loanAmount, setLoanAmount] = useState(5000);
  const [installments, setInstallments] = useState(24);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [formStep, setFormStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activePage, setActivePage] = useState(null);

  const [formData, setFormData] = useState({
    objetivo: 'Quitar Dívidas',
    renda: '',
    nome: '',
    cpf: '',
    email: '',
    telefone: ''
  });

  useEffect(() => {
    const monthlyRate = 0.0485; 
    const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, installments)) / 
                   (Math.pow(1 + monthlyRate, installments) - 1);
    
    setMonthlyPayment(payment.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }));
  }, [loanAmount, installments]);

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
      mensagem: `Solicitação de crédito via site. Valor: ${loanAmount}, Prazo: ${installments}x`
    };

    try {
      const response = await fetch("https://formspree.io/f/xppryabj", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
      title: "Sobre Nós",
      icon: <Info className="text-yellow-500" />,
      content: (
        <div className="space-y-4">
          <p className="font-bold text-lg">Tradição, Solidez e Inovação.</p>
          <p>O Montepio Créditos nasce da necessidade de unir a segurança de uma instituição financeira centenária com a agilidade da era digital. Nossa missão é democratizar o acesso ao crédito consciente, oferecendo taxas justas e processos transparentes.</p>
          <p>Baseados nos valores de confiança e proximidade com o cliente, trabalhamos para que cada empréstimo seja uma ferramenta de crescimento, seja para quitar dívidas, investir em um negócio ou realizar um sonho pessoal.</p>
        </div>
      )
    },
    privacidade: {
      title: "Política de Privacidade",
      icon: <ShieldAlert className="text-yellow-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Seus dados estão seguros conosco.</p>
          <p>No Montepio Créditos, a privacidade do cliente é prioridade absoluta. Coletamos apenas as informações estritamente necessárias para a análise de crédito e prevenção a fraudes.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Criptografia:</strong> Todos os dados são transmitidos via SSL/TLS.</li>
            <li><strong>Finalidade:</strong> Seus dados são usados exclusivamente para a simulação e aprovação do crédito solicitado.</li>
            <li><strong>LGPD:</strong> Estamos em total conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</li>
          </ul>
        </div>
      )
    },
    termos: {
      title: "Termos de Uso",
      icon: <FileText className="text-yellow-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Regras de Utilização do Serviço.</p>
          <p>Ao utilizar o simulador e solicitar crédito no Montepio Créditos, você concorda com os seguintes termos:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Simulação:</strong> Os valores são estimativas e não constituem oferta final.</li>
            <li><strong>Análise:</strong> A aprovação está sujeita à análise de risco e comprovação de renda.</li>
            <li><strong>Veracidade:</strong> O usuário deve fornecer informações verdadeiras sob pena de recusa imediata.</li>
          </ul>
        </div>
      )
    },
    faq: {
      title: "Perguntas Frequentes",
      icon: <HelpCircle className="text-yellow-500" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="font-bold text-slate-900">Quanto tempo demora a aprovação?</p>
            <p className="text-sm text-slate-600">O retorno ocorre em até 48 horas úteis via WhatsApp.</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-slate-900">Como recebo o dinheiro?</p>
            <p className="text-sm text-slate-600">O valor é depositado via PIX ou TED na conta do titular do CPF.</p>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {activePage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-slate-950 p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                {pagesContent[activePage].icon}
                <h3 className="text-xl font-bold">{pagesContent[activePage].title}</h3>
              </div>
              <button onClick={() => setActivePage(null)} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 max-h-[70vh] overflow-y-auto text-slate-600 leading-relaxed">
              {pagesContent[activePage].content}
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 text-right">
              <button onClick={() => setActivePage(null)} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-800 transition-all">
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      <a 
        href="https://wa.me/5561347573740" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[90] bg-[#FFD700] text-slate-900 p-4 rounded-full shadow-2xl hover:bg-yellow-400 transition-all hover:scale-110 animate-bounce-slow group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-slate-800 px-3 py-1 rounded-lg text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-200">
          Falar com Consultor
        </span>
      </a>

      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FFD700] rounded-lg flex items-center justify-center font-bold text-slate-900">M</div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Montepio <span className="text-yellow-600">Créditos</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-yellow-600 transition-colors">Como Funciona</a>
              <a href="#vantagens" className="text-sm font-medium text-slate-600 hover:text-yellow-600 transition-colors">Vantagens</a>
              <a href="#simulador" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-md">
                Simular Agora
              </a>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 absolute w-full animate-in slide-in-from-top duration-300">
            <div className="px-4 py-6 space-y-4">
              <a href="#como-funciona" className="block text-base font-medium text-slate-600 py-2">Como Funciona</a>
              <a href="#vantagens" className="block text-base font-medium text-slate-600 py-2">Vantagens</a>
              <a href="#simulador" className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold">Simular Agora</a>
            </div>
          </div>
        )}
      </nav>

      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-full text-sm font-semibold border border-yellow-200">
              <Zap size={16} />
              <span>Aprovação Digital e Rápida</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
              Crédito seguro <br />
              <span className="text-yellow-500">para sua vida.</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              A solidez do Banco Montepio agora disponível para o seu crédito pessoal. Simule online e receba o valor necessário com a confiança de quem entende de finanças.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#simulador" className="flex items-center justify-center gap-2 bg-[#FFD700] text-slate-900 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-100 group">
                Simular meu Crédito
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" src={`https://i.pravatar.cc/100?img=${i+20}`} alt="User" />
                  ))}
                </div>
                <span className="text-sm text-slate-500 font-medium">+15k clientes satisfeitos</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 w-64 h-64 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.pexels.com/photos/36765718/pexels-photo-36765718.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
                alt="Business Meeting" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle2 className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Crédito Pré-Aprovado</p>
                  <p className="text-xs text-slate-500">Análise instantânea via CPF</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-bold text-slate-400"><ShieldCheck /> SSL SECURE</div>
          <div className="flex items-center gap-2 font-bold text-slate-400"><Lock /> LGPD COMPLIANT</div>
          <div className="flex items-center gap-2 font-bold text-slate-400"><Users /> 100% DIGITAL</div>
          <div className="flex items-center gap-2 font-bold text-slate-400"><CreditCard /> SEM TAXA DE ADESÃO</div>
        </div>
      </section>

      <section id="vantagens" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Por que escolher o Montepio Créditos?</h2>
            <p className="text-slate-600">Unimos a tradição de um banco sólido com a agilidade do crédito digital.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="text-yellow-600" />, title: "Rapidez Digital", desc: "Do simulador ao dinheiro na conta, tudo acontece online. Sem papelada, sem filas.", img: "https://images.pexels.com/photos/36765719/pexels-photo-36765719.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
              { icon: <ShieldCheck className="text-yellow-600" />, title: "Segurança Bancária", desc: "Criptografia de ponta a ponta. Seus dados são tratados com sigilo absoluto.", img: "https://images.pexels.com/photos/36765732/pexels-photo-36765732.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
              { icon: <Clock className="text-yellow-600" />, title: "Planos Flexíveis", desc: "Você escolhe o prazo. Parcelas que não sufocam seu orçamento mensal.", img: "https://images.pexels.com/photos/36765714/pexels-photo-36765714.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-yellow-400 transition-all group shadow-sm hover:shadow-xl">
                <img src={item.img} alt={item.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="p-8">
                  <div className="bg-yellow-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="simulador" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-800 grid lg:grid-cols-2">
            <div className="p-8 lg:p-16 bg-slate-950 text-white">
              <h2 className="text-3xl font-bold mb-8">Simule seu crédito</h2>
              <div className="space-y-10">
                <div className="space-y-4">
                    <div className="flex justify-between items-center mb-2 gap-4">
                      <label className="font-medium opacity-90">Valor do Empréstimo</label>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-2xl text-yellow-400">R$ {loanAmount.toLocaleString('pt-BR')}</span>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <input 
                        type="range" min="1000" max="50000" step="500" 
                        value={loanAmount} 
                        onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
                        className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                      />
                      <input 
                        type="number" 
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(parseInt(e.target.value, 10) || 0)}
                        className="w-24 bg-slate-800 text-white border border-slate-700 rounded-lg px-2 py-1 text-right font-bold text-yellow-400 outline-none focus:ring-1 focus:ring-yellow-500"
                      />
                    </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between mb-2">
                    <label className="font-medium opacity-90">Prazo de Pagamento</label>
                    <span className="font-bold text-2xl text-yellow-400">{installments}x</span>
                  </div>
                  <input 
                    type="range" min="6" max="60" step="6" 
                    value={installments} 
                    onChange={(e) => setInstallments(parseInt(e.target.value, 10))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                  />
                </div>
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
                  <p className="text-sm opacity-80 mb-2">Sua parcela estimada será de:</p>
                  <p className="text-5xl font-black text-yellow-400">{monthlyPayment}</p>
                  <p className="text-xs mt-4 opacity-60">*Taxa média de 4,85% a.m. Sujeito a análise de crédito.</p>
                </div>
              </div>
            </div>
            <div className="p-8 lg:p-16 bg-white">
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-8">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold text-slate-900">Solicitação</h3>
                    <div className="flex gap-2">
                      {[1,2,3].map(step => (
                        <div key={step} className={`h-2 w-8 rounded-full transition-all ${formStep >= step ? 'bg-yellow-500' : 'bg-slate-200'}`} />
                      ))}
                    </div>
                  </div>
                  {formStep === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Qual o objetivo do crédito?</label>
                        <select 
                          value={formData.objetivo}
                          onChange={(e) => handleInputChange('objetivo', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition-all"
                        >
                          <option>Quitar Dívidas</option>
                          <option>Investir no Negócio</option>
                          <option>Reforma da Casa</option>
                          <option>Outros</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Renda Mensal Aproximada</label>
                        <input 
                          required 
                          type="text" 
                          placeholder="R$ 0.000,00" 
                          value={formData.renda}
                          onChange={(e) => handleInputChange('renda', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                        />
                      </div>
                      <button type="button" onClick={nextStep} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                        Próximo Passo <ChevronRight size={20} />
                      </button>
                    </div>
                  )}
                  {formStep === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Nome Completo</label>
                          <input 
                            required 
                            type="text" 
                            placeholder="Ex: João Silva" 
                            value={formData.nome}
                            onChange={(e) => handleInputChange('nome', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">CPF</label>
                          <input 
                            required 
                            type="text" 
                            placeholder="000.000.000-00" 
                            value={formData.cpf}
                            onChange={(e) => handleInputChange('cpf', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">E-mail</label>
                        <input 
                          required 
                          type="email" 
                          placeholder="seu@email.com" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                        />
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
                        <button type="button" onClick={nextStep} className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                          Quase lá <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                  {formStep === 3 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Telefone/WhatsApp</label>
                        <input 
                          required 
                          type="tel" 
                          placeholder="(00) 00000-0000" 
                          value={formData.telefone}
                          onChange={(e) => handleInputChange('telefone', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                        />
                      </div>
                      <div className="flex items-start gap-3 py-4">
                        <input type="checkbox" required className="mt-1 w-4 h-4 accent-yellow-500" />
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Autorizo a análise de crédito e o contato via WhatsApp para finalização do contrato.
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
                        <button type="submit" className="flex-[2] bg-[#FFD700] text-slate-900 py-4 rounded-2xl font-bold hover:bg-yellow-400 transition-all flex items-center justify-center gap-2">
                          Finalizar Pedido <CheckCircle2 size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900">Pedido Recebido!</h3>
                  <p className="text-slate-600 max-w-xs">
                    Sua solicitação entrou em nossa fila de análise. 
                    <br /><br />
                    <strong className="text-slate-900">Um de nossos consultores entrará em contato com você em até com você em até 48 horas via WhatsApp.</strong>
                  </p>
                  <button 
                    onClick={() => {setIsSubmitted(false); setFormStep(1);}} 
                    className="text-yellow-600 font-semibold hover:underline"
                  >
                    Fazer nova simulação
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Quem já usou e aprovou</h2>
            <div className="flex justify-center gap-1 text-yellow-400 mb-2">
              {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={20} />)}
            </div>
            <p className="text-slate-600">Histórias reais de quem recuperou o fôlego financeiro.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Ricardo Mendes", text: "Precisava de 10k para reformar minha loja. O processo foi ágil e transparente, com suporte em todas as etapas!", img: "https://images.pexels.com/photos/36766697/pexels-photo-36766697.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
              { name: "Ana Paula Costa", text: "Tinha medo de burocracia, mas o Montepio resolveu tudo pelo celular. Atendimento nota 10.", img: "https://images.pexels.com/photos/39204859/pexels-photo-39204859.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
              { name: "Marcos Oliveira", text: "Consegui organizar todas as minhas dívidas em uma única parcela que cabe no meu bolso. Recomendo!", img: "https://images.pexels.com/photos/36733320/pexels-photo-36733320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative">
                <img src={item.img} alt={item.name} className="w-16 h-16 rounded-full object-cover mb-6 border-2 border-yellow-500" />
                <p className="text-slate-600 italic mb-6">"{item.text}"</p>
                <h4 className="font-bold text-slate-900">{item.name}</h4>
                <div className="flex gap-1 text-yellow-400 mt-1">
                  {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={14} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Simples, rápido e transparente</h2>
            <p className="text-slate-600">Entenda como funciona nossa jornada de crédito.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            {[
              { step: "01", title: "Simulação Online", desc: "Você define o valor e o prazo. Nossa calculadora mostra a parcela exata.", icon: <Calculator /> },
              { step: "02", title: "Análise de Perfil", desc: "Enviamos seus dados para nossa equipe de crédito analisar em tempo recorde.", icon: <Smartphone /> },
              { step: "03", title: "Liberação do Crédito", desc: "Após a assinatura digital e validação, o valor é liberado na sua conta bancária.", icon: <CreditCard /> },
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4 group">
                <div className="w-20 h-20 bg-white border-4 border-slate-100 text-slate-900 rounded-full flex items-center justify-center shadow-lg group-hover:border-yellow-400 group-hover:text-yellow-600 transition-all duration-300">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-black text-yellow-600 uppercase tracking-widest">{item.step}</span>
                  <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 max-w-xs mx-auto">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-white pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FFD700] rounded-lg flex items-center justify-center font-bold text-slate-900">M</div>
                <span className="text-2xl font-bold tracking-tight">
                  Montepio <span className="text-yellow-500">Créditos</span>
                </span>
              </div>
              <p className="text-slate-400 max-w-sm leading-relaxed">
                Soluções financeiras inteligentes com a solidez de quem entende de crédito. Transparência, agilidade e segurança para você e sua família.
              </p>
              <div className="flex gap-4">
                <a href="https://wa.me/5561347573740" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
                  <MessageCircle size={20} className="text-yellow-500" />
                </a>
                <a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
                  <Instagram size={20} className="text-slate-400" />
                </a>
                <a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
                  <Facebook size={20} className="text-slate-400" />
                </a>
                <a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
                  <Linkedin size={20} className="text-slate-400" />
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-lg font-bold">Links Úteis</h4>
              <div className="flex flex-col gap-3 text-slate-400">
                <button onClick={() => setActivePage('sobre')} className="text-left hover:text-yellow-500 transition-colors">Sobre Nós</button>
                <button onClick={() => setActivePage('faq')} className="text-left hover:text-yellow-500 transition-colors">Perguntas Frequentes</button>
                <button onClick={() => setActivePage('privacidade')} className="text-left hover:text-yellow-500 transition-colors">Privacidade</button>
                <button onClick={() => setActivePage('termos')} className="text-left hover:text-yellow-500 transition-colors">Termos de Uso</button>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-lg font-bold">Contato e Identificação</h4>
              <div className="flex flex-col gap-3 text-slate-400">
                <p className="flex items-center gap-2">
                  <Smartphone size={16} /> (61) 34757-3740
                </p>
                <p className="flex items-center gap-2">
                  <MessageCircle size={16} /> contato@montepiocreditos.com.br
                </p>
                <div className="text-xs opacity-60 leading-relaxed pt-2 border-t border-slate-800">
                  <p className="font-bold text-slate-300 mb-1">Caixa Económica Montepio Geral</p>
                  <p>NIF: 500 792 615</p>
                  <p>Sede: Av. Principal, Centro Financeiro</p>
                  <p>Lisboa, Portugal / Brasília, DF</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Montepio Créditos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LoanLandingPage;
