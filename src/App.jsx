import React, { useState, useEffect } from 'react';
import { 
  Calculator, ShieldCheck, Zap, Clock, CheckCircle2, ArrowRight, 
  Menu, X, ChevronRight, Lock, Smartphone, MessageCircle, 
  Star, Users, CreditCard, Info, FileText, ShieldAlert, HelpCircle,
  Building2, UserCheck, Briefcase, Wallet, Share2, Globe
} from 'lucide-react';

const HubeCredLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    };

    try {
      const response = await fetch("https://formspree.io/f/xppryabj", {
        method: "POST",
        headers: { 
          "Accept": "application/json",
          "Content-Type": "application/json" 
        },
        body: JSON.stringify(data),
      });
      if (response.ok) setIsSubmitted(true);
      else alert("Erro ao enviar. Tente novamente.");
    } catch (error) {
      alert("Erro de conexão.");
    }
  };

  // Componente da Logo em SVG para evitar tela branca por erro de arquivo
  const Logo = ({ className = "h-10" }) => (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-10">
        <path d="M30 20C30 14.4772 34.4772 10 40 10H60C65.5228 10 70 14.4772 70 20V80C70 85.5228 65.5228 90 60 90H40C34.4772 90 30 85.5228 30 80V20Z" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
        <path d="M70 40C75.5228 40 80 44.4772 80 50V60C80 65.5228 75.5228 70 70 70" stroke="#10B981" strokeWidth="8" strokeLinecap="round" />
        <path d="M30 60C24.4772 60 20 55.5228 20 50V40C20 34.4772 24.4772 30 30 30" stroke="#10B981" strokeWidth="8" strokeLinecap="round" />
      </svg>
      <span className="text-2xl font-bold tracking-tight text-slate-900">
        hube <span className="text-emerald-500">cred</span>
      </span>
    </div>
  );

  const pagesContent = {
    sobre: {
      title: "Sobre a Hube Cred",
      icon: <Info className="text-emerald-500" />,
      content: (
        <div className="space-y-4">
          <p className="font-bold text-lg">Conectando você ao capital que impulsiona sonhos.</p>
          <p>A Hube Cred atua como correspondente bancário especializado em crédito inteligente. Nossa missão é simplificar o acesso ao dinheiro, eliminando a burocracia excessiva e oferecendo caminhos para quem foi ignorado pelos bancos tradicionais.</p>
          <p>Seja para salvar o fluxo de caixa de uma empresa ou para organizar a vida financeira pessoal, entregamos agilidade, transparência e a melhor taxa do mercado.</p>
        </div>
      )
    },
    privacidade: {
      title: "Privacidade e Dados",
      icon: <ShieldAlert className="text-emerald-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Segurança de Nível Bancário.</p>
          <p>Seus dados são criptografados e processados sob rigorosa conformidade com a LGPD. Não compartilhamos informações com terceiros sem a sua autorização expressa.</p>
        </div>
      )
    },
    termos: {
      title: "Termos de Uso",
      icon: <FileText className="text-emerald-500" />,
      content: (
        <div className="space-y-4 text-sm">
          <p className="font-bold text-lg">Condições do Serviço.</p>
          <p>As simulações são baseadas em taxas médias. A aprovação final depende da análise de crédito e validação de documentos.</p>
        </div>
      )
    },
    faq: {
      title: "Dúvidas Frequentes",
      icon: <HelpCircle className="text-emerald-500" />,
      content: (
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="font-bold text-slate-900">Negativados podem solicitar?</p>
            <p className="text-sm text-slate-600">Sim! Temos linhas de crédito específicas para quem está com restrições no CPF/CNPJ.</p>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-slate-900">Qual o prazo de liberação?</p>
            <p className="text-sm text-slate-600">Após a aprovação e assinatura digital, o valor cai na conta em até 24h úteis.</p>
          </div>
        </div>
      )
    }
```jsx
}
};

return (
<div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
{activePage && (
<div className="fixed inset-0 z- flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
<div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
<div className="bg-slate-900 p-6 flex justify-between items-center text-white">
<div className="flex items-center gap-3">
{pagesContent[activePage].icon}
<h3 className="text-xl font-bold">{pagesContent[activePage].title}</h3>
</div>
<button onClick={() => setActivePage(null)} className="p-2 hover:bg-slate-800 rounded-full"><X size={24} /></button>
</div>
<div className="p-8 max-h-[70vh] overflow-y-auto text-slate-600">{pagesContent[activePage].content}</div>
<div className="p-6 bg-slate-50 border-t text-right">
<button onClick={() => setActivePage(null)} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold">Fechar</button>
</div>
</div>
</div>
)}

<a href="https://wa.me/5561347573740" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z- bg-emerald-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group">
<MessageCircle size={32} />
</a>

<nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
<div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
<Logo />
<div className="hidden md:flex items-center gap-8">
<a href="#solucoes" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Soluções</a>
<a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Como Funciona</a>
<a href="#simulador" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-md">
Simular Agora
</a>
</div>
<div className="md:hidden">
<button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
{isMenuOpen? <X />: <Menu />}
</button>
</div>
</div>
{isMenuOpen && (
<div className="md:hidden bg-white border-b border-slate-200 absolute w-full animate-in slide-in-from-top duration-300">
<div className="px-4 py-6 space-y-4">
<a href="#solucoes" className="block text-base font-medium text-slate-600 py-2">Soluções</a>
<a href="#como-funciona" className="block text-base font-medium text-slate-600 py-2">Como Funciona</a>
<a href="#simulador" className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold">Simular Agora</a>
</div>
</div>
)}
</nav>

<section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
<div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50 rounded-bl-full -z-10 opacity-50"></div>
<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
<div className="space-y-8">
<div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-semibold border border-emerald-200">
<Zap size={16} />
<span>Correspondente Bancário Especializado</span>
</div>
<h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
O capital que <br />
<span className="text-emerald-500">você precisa,</span><br />
sem burocracia.
</h1>
<p className="text-lg text-slate-600 max-w-xl leading-relaxed">
Soluções de crédito sob medida para Negativados, MEI, Empresas LTDA e Pessoas Físicas. Aprovamos onde outros negam.
</p>
<div className="flex flex-col sm:flex-row gap-4">
<a href="#simulador" className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-800 transition-all shadow-xl group">
Simular meu Crédito
<ArrowRight className="group-hover:translate-x-1 transition-transform" />
</a>
<div className="flex items-center gap-3 px-4 py-2">
<div className="flex -space-x-2">
{[1,2,3,4].map(i => (
<img key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" src={`https://i.pravatar.cc/100?img=${i+30}`} alt="User" />
))}
</div>
<span className="text-sm text-slate-500 font-medium">Aprovações instantâneas</span>
</div>
</div>
</div>
<div className="relative">
<div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
<img
src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
alt="Financial Success"
className="w-full h-full object-cover"
/>
</div>
<div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-bounce-slow">
<div className="flex items-center gap-4">
<div className="bg-emerald-100 p-3 rounded-full">
<CheckCircle2 className="text-emerald-600" />
</div>
<div>
<p className="text-sm font-bold text-slate-900">Crédito para Negativados</p>
<p className="text-xs text-slate-500">Análise flexível e humana</p>
</div>
</div>
</div>
</div>
</div>
</section>

<section id="solucoes" className="py-24 bg-white">
<div className="max-w-7xl mx-auto px-4">
<div className="text-center max-w-3xl mx-auto mb-16">
<h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Para quem é a Hube Cred?</h2>
<p className="text-slate-600">Não importa a sua situação atual, nós temos a linha de crédito ideal para o seu perfil.</p>
</div>
<div className="grid md:grid-cols-4 gap-6">
{[
{ icon: <UserCheck className="text-emerald-500" />, title: "Negativados", desc: "Crédito recuperador para quem precisa de um novo começo.", color: "bg-emerald-50" },
{ icon: <Briefcase className="text-emerald-500" />, title: "MEI", desc: "Capital de giro rápido para impulsionar seu pequeno negócio.", color: "bg-blue-50" },
{ icon: <Building2 className="text-emerald-500" />, title: "Empresas LTDA", desc: "Linhas de expansão e fluxo de caixa para médias empresas.", color: "bg-slate-50" },
{ icon: <Wallet className="text-emerald-500" />, title: "Pessoa Física", desc: "Empréstimos pessoais com as menores taxas do mercado.", color: "bg-orange-50" },
].map((item, idx) => (
<div key={idx} className={`${item.color} p-8 rounded-3xl border border-transparent hover:border-emerald-200 transition-all group cursor-pointer`}>
<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
{item.icon}
</div>
<h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
<p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
</div>
))}
</div>
</div>
</section>

<section id="simulador" className="py-24 px-4 bg-slate-50">
<div className="max-w-6xl mx-auto">
<div className="bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-800 grid lg:grid-cols-2">
<div className="p-8 lg:p-16 bg-slate-950 text-white">
<h2 className="text-3xl font-bold mb-8">Simule seu Capital</h2>
<div className="space-y-10">
<div className="space-y-4">
<div className="flex justify-between items-center mb-2 gap-4">
<label className="font-medium opacity-90">Valor do Crédito</label>
<span className="font-bold text-2xl text-emerald-400">R$ {loanAmount.toLocaleString('pt-BR')}</span>
</div>
<input
type="range" min="1000" max="100000" step="500"
value={loanAmount}
onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
/>
</div>
<div className="space-y-4">
<div className="flex justify-between mb-2">
<label className="font-medium opacity-90">Prazo de Pagamento</label>
<span className="font-bold text-2xl text-emerald-400">{installments}x</span>
</div>
<input
type="range" min="6" max="60" step="6"
value={installments}
onChange={(e) => setInstallments(parseInt(e.target.value, 10))}
className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
/>
</div>
<div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
<p className="text-sm opacity-80 mb-2">Parcela estimada:</p>
<p className="text-5xl font-black text-emerald-400">{monthlyPayment}</p>
<p className="text-xs mt-4 opacity-60">*Taxas competitivas. Sujeito a análise de perfil.</p>*
</div>
</div>
</div>
<div className="p-8 lg:p-16 bg-white">
{!isSubmitted? (
<form onSubmit={handleFormSubmit} className="space-y-8">
<div className="flex justify-between items-center mb-8">
<h3 className="text-2xl font-bold text-slate-900">Solicitação</h3>
<div className="flex gap-2">
{[1,2,3].map(step => (
<div key={step} className={`h-2 w-8 rounded-full transition-all ${formStep >= step ? 'bg-emerald-500' : 'bg-slate-200'}`} />
))}
</div>
</div>
{formStep === 1 && (
<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">Seu Perfil</label>
<select
value={formData.perfil}
onChange={(e) => handleInputChange('perfil', e.target.value)}
className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
>
<option>Pessoa Física</option>
<option>Negativado</option>
<option>MEI</option>
<option>Empresa LTDA</option>
</select>
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">Renda Mensal</label>
<input required type="text" placeholder="R$ 0.000,00" value={formData.renda} onChange={(e) => handleInputChange('renda', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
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
<input required type="text" placeholder="Ex: João Silva" value={formData.nome} onChange={(e) => handleInputChange('nome', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">CPF/CNPJ</label>
<input required type="text" placeholder="000.000.000-00" value={formData.cpf} onChange={(e) => handleInputChange('cpf', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">E-mail</label>
<input required type="email" placeholder="seu@email.com" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="flex gap-4">
<button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
<button type="button" onClick={nextStep} className="flex- bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
Quase lá <ChevronRight size={20} />
</button>
</div>
</div>
)}
{formStep === 3 && (
<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">WhatsApp</label>
<input required type="tel" placeholder="(00) 00000-0000" value={formData.telefone} onChange={(e) => handleInputChange('telefone', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="flex items-start gap-3 py-4">
<input type="checkbox" required className="mt-1 w-4 h-4 accent-emerald-500" />
<p className="text-xs text-slate-500 leading-relaxed">
Autorizo a análise de crédito e o contato via WhatsApp para finalização do contrato.
</p>
</div>
<div className="flex gap-4">
<button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
<button type="submit" className="flex- bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2">
Finalizar Pedido <CheckCircle2 size={20} />
</button>
</div>
</div>
)}
</form>
): (
<div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
<div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
<CheckCircle2 size={48} />
</div>
<h3 className="text-3xl font-bold text-slate-900">Solicitação Enviada!</h3>
<p className="text-slate-600 max-w-xs">
Seu perfil está sendo analisado por nossos especialistas.
<br /><br />
<strong className="text-slate-900">Entraremos em contato via WhatsApp em breve.</strong>
</p>
<button onClick={() => {setIsSubmitted(false); setFormStep(1);}} className="text-emerald-600 font-semibold hover:underline">
Nova Simulação
</button>
</div>
)}
</div>
</div>
</div>
</section>

<section id="como-funciona" className="py-24 px-4 bg-white">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Jornada de Aprovação</h2>
<p className="text-slate-600">Transparência total do início ao fim.</p>
</div>
<div className="grid md:grid-cols-3 gap-12 relative">
<div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
{[
{ step: "01", title: "Simulação", desc: "Escolha o valor e o prazo ideal para sua realidade.", icon: <Calculator /> },
{ step: "02", title: "Análise", desc: "Nossa equipe avalia seu perfil (mesmo negativado).", icon: <Smartphone /> },
{ step: "03", title: "Liberação", desc: "Assinatura digital e dinheiro na conta via PIX.", icon: <CreditCard /> },
].map((item, idx) => (
<div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4 group">
<div className="w-20 h-20 bg-white border-4 border-slate-100 text-slate-900 rounded-full flex items-center justify-center shadow-lg group-hover:border-emerald-400 group-hover:text-emerald-600 transition-all duration-300">
{item.icon}
</div>
<div className="space-y-2">
<span className="text-xs font-black text-emerald-600 uppercase tracking-widest">{item.step}</span>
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
<Logo className="h-12" />
<p className="text-slate-400 max-w-sm leading-relaxed">
Correspondente bancário especializado em soluções de capital para quem busca agilidade e taxas justas.
</p>
<div className="flex gap-4">
<a href="https://wa.me/5561347573740" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<MessageCircle size={20} className="text-emerald-500" />
</a>
<a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<Share2 size={20} className="text-slate-400" />
</a>
<a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<Globe size={20} className="text-slate-400" />
</a>
</div>
</div>
<div className="space-y-6">
<h4 className="text-lg font-bold">Institucional</h4>
<div className="flex flex-col gap-3 text-slate-400">
<button onClick={() => setActivePage('sobre')} className="text-left hover:text-emerald-500 transition-colors">Sobre Nós</button>
<button onClick={() => setActivePage('faq')} className="text-left hover:text-emerald-500 transition-colors">FAQ</button>
<button onClick={() => setActivePage('privacidade')} className="text-left hover:text-emerald-500 transition-colors">Privacidade</button>
<button onClick={() => setActivePage('termos')} className="text-left hover:text-emerald-500 transition-colors">Termos de Uso</button>
</div>
</div>
<div className="space-y-6">
<h4 className="text-lg font-bold">Contato</h4>
<div className="flex flex-col gap-3 text-slate-400">
<p className="flex items-center gap-2"><Smartphone size={16} /> (61) 34757-3740</p>
<p className="flex items-center gap-2"><MessageCircle size={16} /> contato@hubecred.com.br</p>
<div className="text-xs opacity-60 leading-relaxed pt-2 border-t border-slate-800">
<p className="font-bold text-slate-300 mb-1">Hube Cred Soluções Financeiras</p>
<p>CNPJ: 00.000.000/0001-00</p>
<p>Brasília, DF</p>
</div>
</div>
</div>
</div>
<div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
<p>© {new Date().getFullYear()} Hube Cred. Todos os direitos reservados.</p>
</div>
</div>
</footer>
</div>
);
};

export default HubeCredLanding;
``````jsx
}
};

return (
<div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
{activePage && (
<div className="fixed inset-0 z- flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
<div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
<div className="bg-slate-900 p-6 flex justify-between items-center text-white">
<div className="flex items-center gap-3">
{pagesContent[activePage].icon}
<h3 className="text-xl font-bold">{pagesContent[activePage].title}</h3>
</div>
<button onClick={() => setActivePage(null)} className="p-2 hover:bg-slate-800 rounded-full"><X size={24} /></button>
</div>
<div className="p-8 max-h-[70vh] overflow-y-auto text-slate-600">{pagesContent[activePage].content}</div>
<div className="p-6 bg-slate-50 border-t text-right">
<button onClick={() => setActivePage(null)} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold">Fechar</button>
</div>
</div>
</div>
)}

<a href="https://wa.me/5561347573740" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z- bg-emerald-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group">
<MessageCircle size={32} />
</a>

<nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
<div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
<Logo />
<div className="hidden md:flex items-center gap-8">
<a href="#solucoes" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Soluções</a>
<a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Como Funciona</a>
<a href="#simulador" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-md">
Simular Agora
</a>
</div>
<div className="md:hidden">
<button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
{isMenuOpen? <X />: <Menu />}
</button>
</div>
</div>
{isMenuOpen && (
<div className="md:hidden bg-white border-b border-slate-200 absolute w-full animate-in slide-in-from-top duration-300">
<div className="px-4 py-6 space-y-4">
<a href="#solucoes" className="block text-base font-medium text-slate-600 py-2">Soluções</a>
<a href="#como-funciona" className="block text-base font-medium text-slate-600 py-2">Como Funciona</a>
<a href="#simulador" className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold">Simular Agora</a>
</div>
</div>
)}
</nav>

<section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
<div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50 rounded-bl-full -z-10 opacity-50"></div>
<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
<div className="space-y-8">
<div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-semibold border border-emerald-200">
<Zap size={16} />
<span>Correspondente Bancário Especializado</span>
</div>
<h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
O capital que <br />
<span className="text-emerald-500">você precisa,</span><br />
sem burocracia.
</h1>
<p className="text-lg text-slate-600 max-w-xl leading-relaxed">
Soluções de crédito sob medida para Negativados, MEI, Empresas LTDA e Pessoas Físicas. Aprovamos onde outros negam.
</p>
<div className="flex flex-col sm:flex-row gap-4">
<a href="#simulador" className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-800 transition-all shadow-xl group">
Simular meu Crédito
<ArrowRight className="group-hover:translate-x-1 transition-transform" />
</a>
<div className="flex items-center gap-3 px-4 py-2">
<div className="flex -space-x-2">
{[1,2,3,4].map(i => (
<img key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" src={`https://i.pravatar.cc/100?img=${i+30}`} alt="User" />
))}
</div>
<span className="text-sm text-slate-500 font-medium">Aprovações instantâneas</span>
</div>
</div>
</div>
<div className="relative">
<div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
<img
src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
alt="Financial Success"
className="w-full h-full object-cover"
/>
</div>
<div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-bounce-slow">
<div className="flex items-center gap-4">
<div className="bg-emerald-100 p-3 rounded-full">
<CheckCircle2 className="text-emerald-600" />
</div>
<div>
<p className="text-sm font-bold text-slate-900">Crédito para Negativados</p>
<p className="text-xs text-slate-500">Análise flexível e humana</p>
</div>
</div>
</div>
</div>
</div>
</section>

<section id="solucoes" className="py-24 bg-white">
<div className="max-w-7xl mx-auto px-4">
<div className="text-center max-w-3xl mx-auto mb-16">
<h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Para quem é a Hube Cred?</h2>
<p className="text-slate-600">Não importa a sua situação atual, nós temos a linha de crédito ideal para o seu perfil.</p>
</div>
<div className="grid md:grid-cols-4 gap-6">
{[
{ icon: <UserCheck className="text-emerald-500" />, title: "Negativados", desc: "Crédito recuperador para quem precisa de um novo começo.", color: "bg-emerald-50" },
{ icon: <Briefcase className="text-emerald-500" />, title: "MEI", desc: "Capital de giro rápido para impulsionar seu pequeno negócio.", color: "bg-blue-50" },
{ icon: <Building2 className="text-emerald-500" />, title: "Empresas LTDA", desc: "Linhas de expansão e fluxo de caixa para médias empresas.", color: "bg-slate-50" },
{ icon: <Wallet className="text-emerald-500" />, title: "Pessoa Física", desc: "Empréstimos pessoais com as menores taxas do mercado.", color: "bg-orange-50" },
].map((item, idx) => (
<div key={idx} className={`${item.color} p-8 rounded-3xl border border-transparent hover:border-emerald-200 transition-all group cursor-pointer`}>
<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
{item.icon}
</div>
<h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
<p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
</div>
))}
</div>
</div>
</section>

<section id="simulador" className="py-24 px-4 bg-slate-50">
<div className="max-w-6xl mx-auto">
<div className="bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-800 grid lg:grid-cols-2">
<div className="p-8 lg:p-16 bg-slate-950 text-white">
<h2 className="text-3xl font-bold mb-8">Simule seu Capital</h2>
<div className="space-y-10">
<div className="space-y-4">
<div className="flex justify-between items-center mb-2 gap-4">
<label className="font-medium opacity-90">Valor do Crédito</label>
<span className="font-bold text-2xl text-emerald-400">R$ {loanAmount.toLocaleString('pt-BR')}</span>
</div>
<input
type="range" min="1000" max="100000" step="500"
value={loanAmount}
onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
/>
</div>
<div className="space-y-4">
<div className="flex justify-between mb-2">
<label className="font-medium opacity-90">Prazo de Pagamento</label>
<span className="font-bold text-2xl text-emerald-400">{installments}x</span>
</div>
<input
type="range" min="6" max="60" step="6"
value={installments}
onChange={(e) => setInstallments(parseInt(e.target.value, 10))}
className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
/>
</div>
<div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
<p className="text-sm opacity-80 mb-2">Parcela estimada:</p>
<p className="text-5xl font-black text-emerald-400">{monthlyPayment}</p>
<p className="text-xs mt-4 opacity-60">*Taxas competitivas. Sujeito a análise de perfil.</p>
</div>
</div>
</div>
<div className="p-8 lg:p-16 bg-white">
{!isSubmitted? (
<form onSubmit={handleFormSubmit} className="space-y-8">
<div className="flex justify-between items-center mb-8">
<h3 className="text-2xl font-bold text-slate-900">Solicitação</h3>
<div className="flex gap-2">
{[1,2,3].map(step => (
<div key={step} className={`h-2 w-8 rounded-full transition-all ${formStep >= step ? 'bg-emerald-500' : 'bg-slate-200'}`} />
))}
</div>
</div>
{formStep === 1 && (
<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">Seu Perfil</label>
<select
value={formData.perfil}
onChange={(e) => handleInputChange('perfil', e.target.value)}
className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
>
<option>Pessoa Física</option>
<option>Negativado</option>
<option>MEI</option>
<option>Empresa LTDA</option>
</select>
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">Renda Mensal</label>
<input required type="text" placeholder="R$ 0.000,00" value={formData.renda} onChange={(e) => handleInputChange('renda', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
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
<input required type="text" placeholder="Ex: João Silva" value={formData.nome} onChange={(e) => handleInputChange('nome', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">CPF/CNPJ</label>
<input required type="text" placeholder="000.000.000-00" value={formData.cpf} onChange={(e) => handleInputChange('cpf', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">E-mail</label>
<input required type="email" placeholder="seu@email.com" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="flex gap-4">
<button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
<button type="button" onClick={nextStep} className="flex- bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
Quase lá <ChevronRight size={20} />
</button>
</div>
</div>
)}
{formStep === 3 && (
<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">WhatsApp</label>
<input required type="tel" placeholder="(00) 00000-0000" value={formData.telefone} onChange={(e) => handleInputChange('telefone', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="flex items-start gap-3 py-4">
<input type="checkbox" required className="mt-1 w-4 h-4 accent-emerald-500" />
<p className="text-xs text-slate-500 leading-relaxed">
Autorizo a análise de crédito e o contato via WhatsApp para finalização do contrato.
</p>
</div>
<div className="flex gap-4">
<button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
<button type="submit" className="flex- bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2">
Finalizar Pedido <CheckCircle2 size={20} />
</button>
</div>
</div>
)}
</form>
): (
<div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
<div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
<CheckCircle2 size={48} />
</div>
<h3 className="text-3xl font-bold text-slate-900">Solicitação Enviada!</h3>
<p className="text-slate-600 max-w-xs">
Seu perfil está sendo analisado por nossos especialistas.
<br /><br />
<strong className="text-slate-900">Entraremos em contato via WhatsApp em breve.</strong>
</p>
<button onClick={() => {setIsSubmitted(false); setFormStep(1);}} className="text-emerald-600 font-semibold hover:underline">
Nova Simulação
</button>
</div>
)}
</div>
</div>
</div>
</section>

<section id="como-funciona" className="py-24 px-4 bg-white">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Jornada de Aprovação</h2>
<p className="text-slate-600">Transparência total do início ao fim.</p>
</div>
<div className="grid md:grid-cols-3 gap-12 relative">
<div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
{[
{ step: "01", title: "Simulação", desc: "Escolha o valor e o prazo ideal para sua realidade.", icon: <Calculator /> },
{ step: "02", title: "Análise", desc: "Nossa equipe avalia seu perfil (mesmo negativado).", icon: <Smartphone /> },
{ step: "03", title: "Liberação", desc: "Assinatura digital e dinheiro na conta via PIX.", icon: <CreditCard /> },
].map((item, idx) => (
<div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4 group">
<div className="w-20 h-20 bg-white border-4 border-slate-100 text-slate-900 rounded-full flex items-center justify-center shadow-lg group-hover:border-emerald-400 group-hover:text-emerald-600 transition-all duration-300">
{item.icon}
</div>
<div className="space-y-2">
<span className="text-xs font-black text-emerald-600 uppercase tracking-widest">{item.step}</span>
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
<Logo className="h-12" />
<p className="text-slate-400 max-w-sm leading-relaxed">
Correspondente bancário especializado em soluções de capital para quem busca agilidade e taxas justas.
</p>
<div className="flex gap-4">
<a href="https://wa.me/5561347573740" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<MessageCircle size={20} className="text-emerald-500" />
</a>
<a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<Share2 size={20} className="text-slate-400" />
</a>
<a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<Globe size={20} className="text-slate-400" />
</a>
</div>
</div>
<div className="space-y-6">
<h4 className="text-lg font-bold">Institucional</h4>
<div className="flex flex-col gap-3 text-slate-400">
<button onClick={() => setActivePage('sobre')} className="text-left hover:text-emerald-500 transition-colors">Sobre Nós</button>
<button onClick={() => setActivePage('faq')} className="text-left hover:text-emerald-500 transition-colors">FAQ</button>
<button onClick={() => setActivePage('privacidade')} className="text-left hover:text-emerald-500 transition-colors">Privacidade</button>
<button onClick={() => setActivePage('termos')} className="text-left hover:text-emerald-500 transition-colors">Termos de Uso</button>
</div>
</div>
<div className="space-y-6">
<h4 className="text-lg font-bold">Contato</h4>
<div className="flex flex-col gap-3 text-slate-400">
<p className="flex items-center gap-2"><Smartphone size={16} /> (61) 34757-3740</p>
<p className="flex items-center gap-2"><MessageCircle size={16} /> contato@hubecred.com.br</p>
<div className="text-xs opacity-60 leading-relaxed pt-2 border-t border-slate-800">
<p className="font-bold text-slate-300 mb-1">Hube Cred Soluções Financeiras</p>
<p>CNPJ: 00.000.000/0001-00</p>
<p>Brasília, DF</p>
</div>
</div>
</div>
</div>
<div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
<p>© {new Date().getFullYear()} Hube Cred. Todos os direitos reservados.</p>
</div>
</div>
</footer>
</div>
);
};

export default HubeCredLanding;
``````jsx
}
};

return (
<div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
{activePage && (
<div className="fixed inset-0 z- flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
<div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
<div className="bg-slate-900 p-6 flex justify-between items-center text-white">
<div className="flex items-center gap-3">
{pagesContent[activePage].icon}
<h3 className="text-xl font-bold">{pagesContent[activePage].title}</h3>
</div>
<button onClick={() => setActivePage(null)} className="p-2 hover:bg-slate-800 rounded-full"><X size={24} /></button>
</div>
<div className="p-8 max-h-[70vh] overflow-y-auto text-slate-600">{pagesContent[activePage].content}</div>
<div className="p-6 bg-slate-50 border-t text-right">
<button onClick={() => setActivePage(null)} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold">Fechar</button>
</div>
</div>
</div>
)}

<a href="https://wa.me/5561347573740" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z- bg-emerald-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group">
<MessageCircle size={32} />
</a>

<nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
<div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
<Logo />
<div className="hidden md:flex items-center gap-8">
<a href="#solucoes" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Soluções</a>
<a href="#como-funciona" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Como Funciona</a>
<a href="#simulador" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-md">
Simular Agora
</a>
</div>
<div className="md:hidden">
<button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
{isMenuOpen? <X />: <Menu />}
</button>
</div>
</div>
{isMenuOpen && (
<div className="md:hidden bg-white border-b border-slate-200 absolute w-full animate-in slide-in-from-top duration-300">
<div className="px-4 py-6 space-y-4">
<a href="#solucoes" className="block text-base font-medium text-slate-600 py-2">Soluções</a>
<a href="#como-funciona" className="block text-base font-medium text-slate-600 py-2">Como Funciona</a>
<a href="#simulador" className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold">Simular Agora</a>
</div>
</div>
)}
</nav>

<section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
<div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50 rounded-bl-full -z-10 opacity-50"></div>
<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
<div className="space-y-8">
<div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-semibold border border-emerald-200">
<Zap size={16} />
<span>Correspondente Bancário Especializado</span>
</div>
<h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
O capital que <br />
<span className="text-emerald-500">você precisa,</span><br />
sem burocracia.
</h1>
<p className="text-lg text-slate-600 max-w-xl leading-relaxed">
Soluções de crédito sob medida para Negativados, MEI, Empresas LTDA e Pessoas Físicas. Aprovamos onde outros negam.
</p>
<div className="flex flex-col sm:flex-row gap-4">
<a href="#simulador" className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-800 transition-all shadow-xl group">
Simular meu Crédito
<ArrowRight className="group-hover:translate-x-1 transition-transform" />
</a>
<div className="flex items-center gap-3 px-4 py-2">
<div className="flex -space-x-2">
{[1,2,3,4].map(i => (
<img key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" src={`https://i.pravatar.cc/100?img=${i+30}`} alt="User" />
))}
</div>
<span className="text-sm text-slate-500 font-medium">Aprovações instantâneas</span>
</div>
</div>
</div>
<div className="relative">
<div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
<img
src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
alt="Financial Success"
className="w-full h-full object-cover"
/>
</div>
<div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-bounce-slow">
<div className="flex items-center gap-4">
<div className="bg-emerald-100 p-3 rounded-full">
<CheckCircle2 className="text-emerald-600" />
</div>
<div>
<p className="text-sm font-bold text-slate-900">Crédito para Negativados</p>
<p className="text-xs text-slate-500">Análise flexível e humana</p>
</div>
</div>
</div>
</div>
</div>
</section>

<section id="solucoes" className="py-24 bg-white">
<div className="max-w-7xl mx-auto px-4">
<div className="text-center max-w-3xl mx-auto mb-16">
<h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Para quem é a Hube Cred?</h2>
<p className="text-slate-600">Não importa a sua situação atual, nós temos a linha de crédito ideal para o seu perfil.</p>
</div>
<div className="grid md:grid-cols-4 gap-6">
{[
{ icon: <UserCheck className="text-emerald-500" />, title: "Negativados", desc: "Crédito recuperador para quem precisa de um novo começo.", color: "bg-emerald-50" },
{ icon: <Briefcase className="text-emerald-500" />, title: "MEI", desc: "Capital de giro rápido para impulsionar seu pequeno negócio.", color: "bg-blue-50" },
{ icon: <Building2 className="text-emerald-500" />, title: "Empresas LTDA", desc: "Linhas de expansão e fluxo de caixa para médias empresas.", color: "bg-slate-50" },
{ icon: <Wallet className="text-emerald-500" />, title: "Pessoa Física", desc: "Empréstimos pessoais com as menores taxas do mercado.", color: "bg-orange-50" },
].map((item, idx) => (
<div key={idx} className={`${item.color} p-8 rounded-3xl border border-transparent hover:border-emerald-200 transition-all group cursor-pointer`}>
<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
{item.icon}
</div>
<h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
<p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
</div>
))}
</div>
</div>
</section>

<section id="simulador" className="py-24 px-4 bg-slate-50">
<div className="max-w-6xl mx-auto">
<div className="bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-800 grid lg:grid-cols-2">
<div className="p-8 lg:p-16 bg-slate-950 text-white">
<h2 className="text-3xl font-bold mb-8">Simule seu Capital</h2>
<div className="space-y-10">
<div className="space-y-4">
<div className="flex justify-between items-center mb-2 gap-4">
<label className="font-medium opacity-90">Valor do Crédito</label>
<span className="font-bold text-2xl text-emerald-400">R$ {loanAmount.toLocaleString('pt-BR')}</span>
</div>
<input
type="range" min="1000" max="100000" step="500"
value={loanAmount}
onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
/>
</div>
<div className="space-y-4">
<div className="flex justify-between mb-2">
<label className="font-medium opacity-90">Prazo de Pagamento</label>
<span className="font-bold text-2xl text-emerald-400">{installments}x</span>
</div>
<input
type="range" min="6" max="60" step="6"
value={installments}
onChange={(e) => setInstallments(parseInt(e.target.value, 10))}
className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
/>
</div>
<div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
<p className="text-sm opacity-80 mb-2">Parcela estimada:</p>
<p className="text-5xl font-black text-emerald-400">{monthlyPayment}</p>
<p className="text-xs mt-4 opacity-60">*Taxas competitivas. Sujeito a análise de perfil.</p>
</div>
</div>
</div>
<div className="p-8 lg:p-16 bg-white">
{!isSubmitted? (
<form onSubmit={handleFormSubmit} className="space-y-8">
<div className="flex justify-between items-center mb-8">
<h3 className="text-2xl font-bold text-slate-900">Solicitação</h3>
<div className="flex gap-2">
{[1,2,3].map(step => (
<div key={step} className={`h-2 w-8 rounded-full transition-all ${formStep >= step ? 'bg-emerald-500' : 'bg-slate-200'}`} />
))}
</div>
</div>
{formStep === 1 && (
<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">Seu Perfil</label>
<select
value={formData.perfil}
onChange={(e) => handleInputChange('perfil', e.target.value)}
className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
>
<option>Pessoa Física</option>
<option>Negativado</option>
<option>MEI</option>
<option>Empresa LTDA</option>
</select>
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">Renda Mensal</label>
<input required type="text" placeholder="R$ 0.000,00" value={formData.renda} onChange={(e) => handleInputChange('renda', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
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
<input required type="text" placeholder="Ex: João Silva" value={formData.nome} onChange={(e) => handleInputChange('nome', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">CPF/CNPJ</label>
<input required type="text" placeholder="000.000.000-00" value={formData.cpf} onChange={(e) => handleInputChange('cpf', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
</div>
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">E-mail</label>
<input required type="email" placeholder="seu@email.com" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="flex gap-4">
<button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
<button type="button" onClick={nextStep} className="flex- bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
Quase lá <ChevronRight size={20} />
</button>
</div>
</div>
)}
{formStep === 3 && (
<div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
<div className="space-y-2">
<label className="text-sm font-semibold text-slate-700">WhatsApp</label>
<input required type="tel" placeholder="(00) 00000-0000" value={formData.telefone} onChange={(e) => handleInputChange('telefone', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
</div>
<div className="flex items-start gap-3 py-4">
<input type="checkbox" required className="mt-1 w-4 h-4 accent-emerald-500" />
<p className="text-xs text-slate-500 leading-relaxed">
Autorizo a análise de crédito e o contato via WhatsApp para finalização do contrato.
</p>
</div>
<div className="flex gap-4">
<button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">Voltar</button>
<button type="submit" className="flex- bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-2">
Finalizar Pedido <CheckCircle2 size={20} />
</button>
</div>
</div>
)}
</form>
): (
<div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
<div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
<CheckCircle2 size={48} />
</div>
<h3 className="text-3xl font-bold text-slate-900">Solicitação Enviada!</h3>
<p className="text-slate-600 max-w-xs">
Seu perfil está sendo analisado por nossos especialistas.
<br /><br />
<strong className="text-slate-900">Entraremos em contato via WhatsApp em breve.</strong>
</p>
<button onClick={() => {setIsSubmitted(false); setFormStep(1);}} className="text-emerald-600 font-semibold hover:underline">
Nova Simulação
</button>
</div>
)}
</div>
</div>
</div>
</section>

<section id="como-funciona" className="py-24 px-4 bg-white">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Jornada de Aprovação</h2>
<p className="text-slate-600">Transparência total do início ao fim.</p>
</div>
<div className="grid md:grid-cols-3 gap-12 relative">
<div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
{[
{ step: "01", title: "Simulação", desc: "Escolha o valor e o prazo ideal para sua realidade.", icon: <Calculator /> },
{ step: "02", title: "Análise", desc: "Nossa equipe avalia seu perfil (mesmo negativado).", icon: <Smartphone /> },
{ step: "03", title: "Liberação", desc: "Assinatura digital e dinheiro na conta via PIX.", icon: <CreditCard /> },
].map((item, idx) => (
<div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4 group">
<div className="w-20 h-20 bg-white border-4 border-slate-100 text-slate-900 rounded-full flex items-center justify-center shadow-lg group-hover:border-emerald-400 group-hover:text-emerald-600 transition-all duration-300">
{item.icon}
</div>
<div className="space-y-2">
<span className="text-xs font-black text-emerald-600 uppercase tracking-widest">{item.step}</span>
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
<Logo className="h-12" />
<p className="text-slate-400 max-w-sm leading-relaxed">
Correspondente bancário especializado em soluções de capital para quem busca agilidade e taxas justas.
</p>
<div className="flex gap-4">
<a href="https://wa.me/5561347573740" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<MessageCircle size={20} className="text-emerald-500" />
</a>
<a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<Share2 size={20} className="text-slate-400" />
</a>
<a href="#" className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-800">
<Globe size={20} className="text-slate-400" />
</a>
</div>
</div>
<div className="space-y-6">
<h4 className="text-lg font-bold">Institucional</h4>
<div className="flex flex-col gap-3 text-slate-400">
<button onClick={() => setActivePage('sobre')} className="text-left hover:text-emerald-500 transition-colors">Sobre Nós</button>
<button onClick={() => setActivePage('faq')} className="text-left hover:text-emerald-500 transition-colors">FAQ</button>
<button onClick={() => setActivePage('privacidade')} className="text-left hover:text-emerald-500 transition-colors">Privacidade</button>
<button onClick={() => setActivePage('termos')} className="text-left hover:text-emerald-500 transition-colors">Termos de Uso</button>
</div>
</div>
<div className="space-y-6">
<h4 className="text-lg font-bold">Contato</h4>
<div className="flex flex-col gap-3 text-slate-400">
<p className="flex items-center gap-2"><Smartphone size={16} /> (61) 34757-3740</p>
<p className="flex items-center gap-2"><MessageCircle size={16} /> contato@hubecred.com.br</p>
<div className="text-xs opacity-60 leading-relaxed pt-2 border-t border-slate-800">
<p className="font-bold text-slate-300 mb-1">Hube Cred Soluções Financeiras</p>
<p>CNPJ: 00.000.000/0001-00</p>
<p>Brasília, DF</p>
</div>
</div>
</div>
</div>
<div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
<p>© {new Date().getFullYear()} Hube Cred. Todos os direitos reservados.</p>
</div>
</div>
</footer>
</div>
);
};

export default HubeCredLanding;
