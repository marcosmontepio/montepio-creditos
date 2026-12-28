import React, { useEffect, useRef, useState } from 'react';
import { normalizeCnpj, validCnpj } from './esc-rules.js';
import { Lock, Mail, CheckCircle2, X } from 'lucide-react';

const field = "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const button = "w-full rounded-xl bg-[#071846] px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[#123065]";
const siteKey = import.meta.env.VITE_HUBCRED_TURNSTILE_SITE_KEY;
let turnstilePromise;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstilePromise) {
    turnstilePromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error('Verificação indisponível.'));
      script.onerror = () => reject(new Error('Verificação indisponível.'));
      document.head.appendChild(script);
    }).catch(err => { turnstilePromise = null; throw err; });
  }
  return turnstilePromise;
}

function SecurityChallenge({ onToken, onError, resetKey }) {
  const host = useRef(null);
  const callbacks = useRef({ onToken, onError });
  callbacks.current = { onToken, onError };
  useEffect(() => {
    let disposed = false;
    let api, widget;
    callbacks.current.onToken('');
    if (!siteKey) {
      callbacks.current.onError('Verificação de segurança ainda não configurada.');
      return;
    }
    loadTurnstile().then(instance => {
      if (disposed || !host.current) return;
      api = instance;
      widget = api.render(host.current, {
        sitekey: siteKey, size: 'flexible',
        callback: token => callbacks.current.onToken(token),
        'expired-callback': () => callbacks.current.onToken(''),
        'error-callback': () => { callbacks.current.onToken(''); callbacks.current.onError('Não foi possível validar. Tente novamente.'); }
      });
    }).catch(() => { if (!disposed) callbacks.current.onError('Não foi possível carregar a verificação.'); });
    return () => { disposed = true; if (api && widget !== undefined) api.remove(widget); };
  }, [resetKey]);
  return <div ref={host} className="min-w-0 max-w-full" />;
}

export async function creditRequest(acao, data, token) {
  const response = await fetch('/api/credito', {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: JSON.stringify({ acao, ...data })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.erro || 'Serviço temporariamente indisponível.');
  return result;
}

export function CreditEmailAccess({ mode, initialEmail = '', onVerified }) {
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [resetKey, setResetKey] = useState(0);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);
  const [resendAfter, setResendAfter] = useState(0);
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    if (!resendAfter) return;
    const update = () => setRemaining(Math.max(0, Math.ceil((resendAfter-Date.now())/1000)));
    update();
    const timer = setInterval(update,1000);
    return () => clearInterval(timer);
  }, [resendAfter]);

  async function send(e) {
    e.preventDefault();
    if (busy || !captcha) return;
    setBusy(true); setMessage('');
    try {
      await creditRequest('enviar_codigo', { email, modo: mode, captchaToken: captcha });
      setSent(true); setResendAfter(Date.now()+60000);
      setMessage('Se o e-mail estiver apto, você receberá um código. Confira também a caixa de spam.');
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); setCaptcha(''); setResetKey(v=>v+1); }
  }

  async function verify(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setMessage('');
    try {
      const result = await creditRequest('verificar_codigo', { email, codigo: code });
      await onVerified(result.token);
      setDone(true);
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); setCode(''); }
  }

  if (done) return <p className="flex gap-2 items-center text-emerald-700 font-semibold" role="status"><CheckCircle2 size={20}/> E-mail confirmado.</p>;
  return (
    <div className="space-y-4">
      {!sent ? <form onSubmit={send} className="space-y-4">
        <label className="block space-y-2"><span className="text-sm font-semibold">E-mail cadastrado</span>
          <input className={field} type="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} readOnly={mode==='cadastro'} autoComplete="email" />
        </label>
        <SecurityChallenge onToken={setCaptcha} onError={setMessage} resetKey={resetKey}/>
        <button type="submit" className={button} disabled={busy || !captcha}>{busy?'Enviando…':'Enviar código por e-mail'}</button>
      </form> : <form onSubmit={verify} className="space-y-4">
        <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-3 text-emerald-800"><Mail size={20}/><p className="text-sm break-all">Verifique a caixa de entrada de {email}</p></div>
        <label className="block space-y-2"><span className="text-sm font-semibold">Código de 8 dígitos</span>
          <input className={field+' text-center text-2xl tracking-widest'} type="text" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{8}" maxLength={8} value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))}/>
        </label>
        <button className={button} disabled={busy || code.length!==8} type="submit">{busy?'Confirmando…':'Confirmar código'}</button>
        <button type="button" className="text-emerald-700 text-sm font-semibold disabled:opacity-50" disabled={busy || remaining>0} onClick={()=>{setSent(false);setCode('');setMessage('');}}>{remaining>0?'Reenviar em '+remaining+'s':'Solicitar novo código'}</button>
      </form>}
      {message && <p role="status" className="text-sm text-slate-600 break-words">{message}</p>}
      <p className="text-xs text-slate-500">Nunca compartilhe seu código com terceiros nem com nossa equipe.</p>
    </div>
  );
}

export function CreditRegistrationModal({ email, onClose, onVerified }) {
  return <div role="dialog" aria-modal="true" aria-label="Confirmar e-mail" className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#030D38]/80">
    <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl space-y-5">
      <div className="flex justify-between items-center gap-3"><h2 className="text-xl font-bold">Confirme seu e-mail</h2><button type="button" aria-label="Fechar" onClick={onClose}><X size={24}/></button></div>
      <p className="text-sm text-slate-600">Confirme seu e-mail para registrar a solicitação e consultar seu resultado depois.</p>
      <CreditEmailAccess mode="cadastro" initialEmail={email} onVerified={onVerified}/>
    </div>
  </div>;
}

const labels = { em_analise:'Em análise', aprovado:'Aprovado', recusado:'Não aprovado', contratado:'Contratado', cancelado:'Cancelado' };
const brl = cents => (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

export function CreditStatus() {
  const [cpf,setCpf] = useState('');
  const [result,setResult] = useState(null);
  const [accessKey,setAccessKey] = useState(0);
  const [lockedCpf,setLockedCpf] = useState('');
  async function check(token) {
    const response = await creditRequest('consultar',{cpf:lockedCpf},token);
    setResult(response.solicitacoes);
  }
  return <section id="contratar" className="scroll-mt-20 py-16 sm:py-24 px-4 bg-gradient-to-br from-[#030D38] to-[#064B50]">
    <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
      <div className="text-white space-y-4 lg:pt-12">
        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center"><Lock className="text-[#00E58A]"/></div>
        <h2 className="text-3xl sm:text-4xl font-bold">Acompanhe seu crédito</h2>
        <p className="text-slate-200">Consulte o resultado da sua solicitação em até 15 dias após o cadastro, usando o CNPJ da empresa e o mesmo e-mail confirmado.</p>
      </div>
      <div className="min-w-0 rounded-3xl bg-white p-5 sm:p-8 space-y-5">
        {result===null ? <>
          <h3 className="text-xl font-bold">Consultar solicitação</h3>
          {!lockedCpf ? <form className="space-y-4" onSubmit={e=>{e.preventDefault();const doc = normalizeCnpj(cpf); if (!validCnpj(doc)) { e.currentTarget.querySelector('input').setCustomValidity('Informe um CNPJ válido.'); e.currentTarget.reportValidity(); return; } setLockedCpf(doc);}}>
            <label className="block space-y-2"><span className="text-sm font-semibold">CNPJ da empresa</span>
              <input className={field} type="text" required maxLength={18} value={cpf} onChange={e=>{e.target.setCustomValidity("");setCpf(e.target.value.toUpperCase());}} placeholder="CNPJ numérico ou alfanumérico"/>
            </label>
            <button type="submit" className={button}>Continuar</button>
          </form> : <>
            <CreditEmailAccess key={accessKey} mode="consulta" onVerified={check}/>
            <button type="button" className="text-sm text-emerald-700 font-semibold" onClick={()=>{setLockedCpf('');setAccessKey(v=>v+1);}}>Alterar documento</button>
          </>}
        </> : <div className="space-y-4">
          <h3 className="text-xl font-bold">Resultado da consulta</h3>
          {result.length===0 ? <p className="text-slate-600">Nenhuma solicitação ativa encontrada para este documento e e-mail verificado. Solicitações com mais de 15 dias não aparecem nesta consulta.</p> : result.map(item=><article key={item.protocolo} className="rounded-xl border border-slate-200 p-4 space-y-2">
            <p className="font-semibold text-[#030D38]">{brl(item.valor_centavos)} · {item.prazo_meses} meses</p>
            <p className={'font-bold '+(item.status==='aprovado'?'text-emerald-700':'text-slate-700')}>{labels[item.status]||'Em atualização'}</p>
            {item.status==='aprovado' && <p className="text-sm text-slate-600">Resultado registrado. A equipe orientará os próximos passos da contratação; o formulário digital ainda não está disponível.</p>}
            <p className="text-xs text-slate-500 break-all">Protocolo: {item.protocolo}</p>
          </article>)}
          <button className={button} onClick={()=>{setCpf('');setLockedCpf('');setResult(null);setAccessKey(v=>v+1);}}>Nova consulta</button>
        </div>}
      </div>
    </div>
  </section>;
}

