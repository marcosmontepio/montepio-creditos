import React, { useState, useEffect } from 'react';
import { 
  Calculator, ShieldCheck, Zap, Clock, CheckCircle2, ArrowRight, 
  Menu, X, ChevronRight, Lock, Smartphone, MessageCircle, 
  Star, Users, CreditCard, Info, FileText, ShieldAlert, HelpCircle,
  Building2, UserCheck, Briefcase, Wallet, Share2, Globe, Layout
} from 'lucide-react';

const Brand = ({ dark = false }) => (
  <a href="#" aria-label="Hubcred - início" className="flex items-center gap-3 shrink-0">
    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAA7I0lEQVR4nO29e5AkyX3f9/llVff0PHdm37t3e4fF3h0OOOJF4AgDBwIgJVAy7KBCpkIOEpQtORSyQhE0ww9FMPSHHFTIISGCshwWLcEyCYEhyqRJUaQp0qRokQeSoiSINEDicM+9u727vd273dmd3Xn3oyp//iMzq7Kqu2d6pntmZ4/4bfROV3VVZmXWt76/R/4ySwDlwMVAMocki5AcAzMLMgWSAIJquISdLkV2+E0Hny7187T+44i/DTpm0LUN+X1g0YPq36mNo1zHoGvauRzRHmgG2kbzTbB3IV9DtHMYwEA4MACKA1t6BpIlMDNA4mu0NVzsBMA93JSRbvQuZezp+GFl7Fb0uHXE9QwC/17Ll+ijoF2wa5AtQ3YbtD3mte5c82QBKKkDXXoOkgXHcqplNQNrPIxn7Vuys0SgFSlviXYcCLPrkN89kFonc/clgfQ8NB72bGf9J65m0JN5VME3THW/k0XKPwrlPTOAhfwWdF+DfHWiNY7fu+lJaF5yKldtVORuRR+gBbBv2Yv9904E6U7q2wAZZG9D9wrY8VXzeAiQKZh61KlbwDHeXoo7agAczXAffuxRast+ZYQ+kATsNnQuOzCOWdv+ei05AVPvgWTWsx57KGonD/Reym6dvxP44t/3WGdF5R0FGeVB9BfduwbdV0B7+65p761uvguaj/gNu+9i7l8G3AtT7lLfwGjAvZadwkq13yRxNmH7WbCb+6ppD602MPUYNC7400a19e4HmURoJJb7WRvsERZinD3YfhbyOwdVk4GpJ6BxDsjYNfh6X8m9At87SQQ0h/Y3nbc8+lmj9JaB1vu8s5GPftp9I5ME4Lj9Uves76e+9iDsfBOy0UBoRip06r0R+OD+6ZBR5Si35yhfW13U2YRTT7jRrxFkdwA23w2N85TO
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
