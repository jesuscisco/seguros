"use client";
"use cl  key={item.title}ent";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight, ShieldCheck, HeartPulse, HeartHandshake, CarFront, House,
  BriefcaseBusiness, Users, Building2, CheckCircle2, Menu, X, MessageCircle,
  ClipboardCheck, Clock3, Handshake, ChevronDown,PiggyBank,
} from "lucide-react";

const WHATSAPP = "526621680616"; // +52 662 168 0616
const waLink = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const personalProducts = [
  { title: "Seguro de vida", desc: "Ayuda a proteger la estabilidad económica de quienes más quieres.", icon: HeartHandshake },
  { title: "Planes de retiro",desc:"Construye hoy el futuro que deseas. Conoce alternativas de ahorro y planeación para disfrutar de un retiro con mayor tranquilidad.",icon: PiggyBank,cta: "Conoce tus opciones"},
  { title: "Gastos médicos mayores", desc: "Conoce alternativas para cuidar tu salud y proteger tu patrimonio.", icon: HeartPulse },
  { title: "Seguro de auto", desc: "Protección para tu vehículo y respaldo ante imprevistos en el camino.", icon: CarFront },
  { title: "Seguro de hogar", desc: "Cuida tu casa, tus pertenencias y la tranquilidad de tu familia.", icon: House },
];

const businessProducts = [
  { title: "Protección empresarial", desc: "Alternativas para proteger instalaciones, activos y continuidad del negocio.", icon: Building2 },
  { title: "Seguros colectivos", desc: "Opciones de protección para grupos de colaboradores y sus familias.", icon: Users },
  { title: "Vida grupo", desc: "Soluciones de vida para empresas y organizaciones, según sus necesidades.", icon: ShieldCheck },
  { title: "Prestaciones para empleados", desc: "Beneficios asegurables que pueden fortalecer la propuesta de valor de tu empresa.", icon: BriefcaseBusiness },
];

const faqs = [
  { q: "¿CISCO Seguros trabaja con GNP?", a: "CISCO Seguros brinda asesoría sobre alternativas de seguros. La disponibilidad de productos, condiciones y cualquier relación comercial o autorización de marca deben confirmarse directamente con el asesor antes de contratar." },
  { q: "¿Puedo solicitar una cotización sin compromiso?", a: "Sí. Puedes compartir tus datos básicos y el tipo de protección que buscas. Un asesor podrá contactarte para conocer tus necesidades y revisar opciones disponibles." },
  { q: "¿Atienden empresas además de personas y familias?", a: "Sí. El sitio contempla atención para personas, familias, empresas y organizaciones, incluyendo consultas sobre seguros colectivos y prestaciones para empleados." },
  { q: "¿La cotización garantiza que el seguro será contratado?", a: "No. Las cotizaciones son orientativas y están sujetas a evaluación, aceptación, tarifas, coberturas, exclusiones y condiciones de la aseguradora correspondiente." },
];

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audience, setAudience] = useState("Persona o familia");
  const [product, setProduct] = useState("Quiero asesoría para elegir");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  function submitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    const text = [
      "Hola, CISCO Seguros. Quiero solicitar asesoría.",
      `Nombre: ${name}`,
      `Teléfono: ${phone}`,
      email ? `Correo: ${email}` : "",
      `Perfil: ${audience}`,
      `Seguro de interés: ${product}`,
      `Comentarios: ${message || "Sin comentarios adicionales"}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  const nav = [ ["Soluciones", "#soluciones"], ["Empresas", "#empresas"], ["Cómo trabajamos", "#proceso"], ["Preguntas", "#preguntas"] ];

  return (
    <main className="overflow-hidden">
      
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container-site flex h-[82px] items-center justify-between gap-5">
          <a href="#inicio" className="flex shrink-0 items-center gap-3" aria-label="CISCO Seguros, inicio">
            <Image src="/logo-cisco.png" alt="Logotipo de CISCO Seguros" width={66} height={66} priority className="h-[62px] w-[62px] object-contain" />
            <span className="leading-none"><strong className="block text-[19px] tracking-[.16em] text-[#09264d]">CISCO</strong><small className="mt-1 block text-[10px] tracking-[.42em] text-[#a7792b]">SEGUROS</small></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-slate-600 md:flex">
            {nav.map(([label, href]) => <a key={href} href={href} className="transition hover:text-[#a7792b]">{label}</a>)}
          </nav>
          <a href="#cotizar" className="gold-gradient hidden rounded-lg px-5 py-3 text-sm font-extrabold text-[#102847] shadow-sm transition hover:-translate-y-0.5 md:inline-flex">Solicitar asesoría <ArrowRight size={16} /></a>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg border border-slate-200 p-2 text-[#09264d] md:hidden" aria-label="Abrir menú">{mobileOpen ? <X /> : <Menu />}</button>
        </div>
        {mobileOpen && <nav className="container-site grid gap-1 border-t border-slate-100 py-3 md:hidden">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">{label}</a>)}<a href="#cotizar" onClick={() => setMobileOpen(false)} className="mt-1 rounded-lg bg-[#c99a43] px-3 py-3 text-center text-sm font-bold text-[#09264d]">Solicitar asesoría</a></nav>}
      </header>

      <section id="inicio" className="hero-bg relative text-white">
        <div className="container-site relative grid items-center gap-12 py-16 md:grid-cols-[1.08fr_.92fr] md:py-24">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e6c47755] bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#e6c477]"><ShieldCheck size={15} /> Protección para cada etapa de tu vida</div>
            <h1 className="max-w-3xl text-[42px] font-extrabold leading-[1.04] tracking-[-.045em] sm:text-5xl lg:text-[64px]">Protegemos lo que <span className="text-[#e6c477]">más importa.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">Asesoría personalizada para personas, familias y empresas. Te ayudamos a explorar opciones para proteger tu salud, tu patrimonio, tu equipo y el futuro de quienes dependen de ti.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#cotizar" className="gold-gradient inline-flex items-center justify-center gap-2 rounded-lg px-6 py-4 text-sm font-extrabold text-[#102847] shadow-lg transition hover:-translate-y-0.5">Quiero recibir asesoría <ArrowRight size={17} /></a>
              <a href={waLink("Hola, CISCO Seguros. Quiero conocer sus opciones de seguros.")} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"><MessageCircle size={17} /> Hablar por WhatsApp</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-blue-100"><span className="flex items-center gap-2"><CheckCircle2 className="text-[#e6c477]" size={15}/> Atención personalizada</span><span className="flex items-center gap-2"><CheckCircle2 className="text-[#e6c477]" size={15}/> Personas y empresas</span><span className="flex items-center gap-2"><CheckCircle2 className="text-[#e6c477]" size={15}/> Acompañamiento</span></div>
          </div>
          <div className="mx-auto w-full max-w-[410px] rounded-[22px] bg-white p-3 shadow-[0_25px_80px_#0005] sm:p-4"><Image src="/logo-cisco.png" alt="CISCO Seguros: Protegemos lo que más importa" width={900} height={900} className="h-auto w-full rounded-xl" priority /></div>
        </div>
        <div className="pointer-events-none absolute -right-36 -top-40 h-[520px] w-[520px] rounded-full border border-white/10 shadow-[0_0_0_55px_#ffffff08,0_0_0_110px_#ffffff05]" />
      </section>

      <section id="soluciones" className="section-pad bg-[#f7f8fa]">
        <div className="container-site">
          <div className="mx-auto mb-12 max-w-2xl text-center"><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#a7792b]">Soluciones para ti y los tuyos</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#09264d] sm:text-[42px]">Protección personal y familiar</h2><p className="mt-4 text-base leading-7 text-slate-500">Cada persona y cada familia tiene necesidades distintas. Conversemos para identificar qué tipo de protección podría hacer sentido para ti.</p></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {personalProducts.map(({ title, desc, icon: Icon }, index) => {
              // En escritorio: 3 tarjetas en la primera fila y 2 centradas en la segunda.
              const placement =
                index < 3
                  ? "lg:col-span-2"
                  : index === 3
                    ? "lg:col-span-2 lg:col-start-2"
                    : "lg:col-span-2 lg:col-start-4";

              return (
                <article
                  key={title}
                  className={`${placement} group flex min-h-[250px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#d9c18f] hover:shadow-xl`}
                >
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#f7f0e3] text-[#a8792c]">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-lg font-bold text-[#09264d]">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{desc}</p>
                  <a
                    href="#cotizar"
                    onClick={() => setProduct(title)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#9a6c22]"
                  >
                    Solicitar información <ArrowRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="empresas" className="section-pad bg-white">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div className="relative flex min-h-[350px] flex-col justify-end overflow-hidden rounded-[22px] bg-gradient-to-br from-[#09264d] to-[#1c4a78] p-8 text-white sm:p-10"><div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#e6c47766] shadow-[0_0_0_40px_#e6c47710,0_0_0_80px_#e6c47708]"/><div className="relative z-10"><span className="text-[11px] font-bold uppercase tracking-[.2em] text-[#e6c477]">Soluciones para organizaciones</span><h2 className="mt-4 max-w-md text-3xl font-extrabold leading-tight sm:text-4xl">Tu empresa también merece estar protegida.</h2><p className="mt-4 max-w-md leading-7 text-blue-100">Explora opciones para cuidar tus activos, respaldar a tus colaboradores y fortalecer la protección de tu organización.</p><a href="#cotizar" onClick={() => {setAudience("Empresa u organización"); setProduct("Quiero asesoría empresarial");}} className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#c99a43] px-5 py-3 text-sm font-extrabold text-[#09264d]">Solicitar asesoría empresarial <ArrowRight size={16}/></a></div></div>
            <div><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#a7792b]">CISCO para empresas</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#09264d] sm:text-[40px]">Protección para el negocio y las personas que lo hacen posible.</h2><p className="mt-4 leading-7 text-slate-500">Acompañamos a empresas y organizaciones en la exploración de alternativas de aseguramiento, de acuerdo con su actividad, tamaño y necesidades.</p><div className="mt-8 grid gap-5 sm:grid-cols-2">{businessProducts.map(({title,desc,icon:Icon}) => <div key={title} className="flex gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f7f0e3] text-[#a8792c]"><Icon size={21}/></div><div><h3 className="font-bold text-[#09264d]">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{desc}</p></div></div>)}</div></div>
          </div>
        </div>
      </section>

      <section id="proceso" className="section-pad bg-[#f7f8fa]">
        <div className="container-site"><div className="mx-auto mb-12 max-w-2xl text-center"><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#a7792b]">Un proceso claro</span><h2 className="mt-3 text-3xl font-extrabold text-[#09264d] sm:text-[40px]">Te acompañamos paso a paso</h2><p className="mt-4 text-slate-500">Queremos que entiendas tus alternativas y puedas tomar una decisión informada.</p></div><div className="grid gap-7 md:grid-cols-3">{[{n:"01",icon:ClipboardCheck,title:"Conocemos tus necesidades",desc:"Nos cuentas qué quieres proteger y cuáles son tus prioridades."},{n:"02",icon:Handshake,title:"Revisamos alternativas",desc:"Te orientamos sobre opciones, alcances y condiciones disponibles."},{n:"03",icon:Clock3,title:"Te damos seguimiento",desc:"Resolvemos tus dudas y te acompañamos durante el proceso."}].map(({n,icon:Icon,title,desc})=><div key={n} className="text-center"><div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#09264d] text-[#e6c477]"><Icon size={25}/></div><div className="text-xs font-extrabold tracking-[.2em] text-[#b18132]">PASO {n}</div><h3 className="mt-2 text-lg font-bold text-[#09264d]">{title}</h3><p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">{desc}</p></div>)}</div></div>
      </section>

      <section id="cotizar" className="bg-[#09264d] py-20 text-white">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#e6c477]">Da el primer paso</span><h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-[43px]">Cuéntanos qué quieres proteger.</h2><p className="mt-5 leading-7 text-blue-100">Comparte algunos datos y te contactaremos para conocer mejor tu situación. La asesoría inicial te ayudará a identificar los siguientes pasos.</p><div className="mt-8 space-y-4 text-sm text-blue-100"><p className="flex items-center gap-3"><MessageCircle className="text-[#e6c477]" size={19}/> WhatsApp: 662 168 0616</p><p className="flex items-center gap-3"><ShieldCheck className="text-[#e6c477]" size={19}/> Atención a personas, familias y empresas</p></div><p className="mt-8 text-xs leading-5 text-blue-200/70">Al enviar, se abrirá WhatsApp con el mensaje preparado para que puedas revisarlo y enviarlo. No almacenamos los datos en este sitio.</p></div>
          <form onSubmit={submitLead} className="rounded-2xl bg-white p-6 text-[#17263b] shadow-2xl sm:p-8">
            <h3 className="text-2xl font-extrabold text-[#09264d]">Solicita asesoría</h3><p className="mt-1 text-sm text-slate-500">Completa los campos y continúa por WhatsApp.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-slate-700">Nombre completo<input className="input-field mt-2" value={name} onChange={e=>setName(e.target.value)} placeholder="Tu nombre" required /></label>
              <label className="text-xs font-bold text-slate-700">Teléfono<input className="input-field mt-2" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="10 dígitos" pattern="[0-9+() -]{10,20}" required /></label>
              <label className="text-xs font-bold text-slate-700 sm:col-span-2">Correo electrónico (opcional)<input className="input-field mt-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tunombre@correo.com" /></label>
              <label className="text-xs font-bold text-slate-700">¿Para quién buscas protección?<select className="input-field mt-2" value={audience} onChange={e=>setAudience(e.target.value)}><option>Persona o familia</option><option>Empresa u organización</option></select></label>
              <label className="text-xs font-bold text-slate-700">¿Qué te interesa?<select className="input-field mt-2" value={product} onChange={e=>setProduct(e.target.value)}><option>Quiero asesoría para elegir</option><option>Seguro de vida</option><option>Gastos médicos mayores</option><option>Seguro de auto</option><option>Seguro de hogar</option><option>Protección empresarial</option><option>Seguros colectivos / vida grupo</option><option>Prestaciones para empleados</option><option>Otro</option></select></label>
              <label className="text-xs font-bold text-slate-700 sm:col-span-2">Cuéntanos un poco más (opcional)<textarea className="input-field mt-2 min-h-[92px] resize-y" value={message} onChange={e=>setMessage(e.target.value)} placeholder="¿Qué te gustaría proteger? ¿Tienes alguna duda?" /></label>
            </div>
            <label className="mt-5 flex items-start gap-2 text-[11px] leading-5 text-slate-500"><input type="checkbox" className="mt-1 accent-[#09264d]" checked={consent} onChange={e=>setConsent(e.target.checked)} required /><span>Acepto que CISCO Seguros me contacte respecto a esta solicitud y declaro haber leído el <a href="#privacidad" className="font-bold text-[#9a6c22] underline">aviso de privacidad</a>.</span></label>
            <button type="submit" className="gold-gradient mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-5 py-4 text-sm font-extrabold text-[#102847] transition hover:-translate-y-0.5">Continuar por WhatsApp <ArrowRight size={17}/></button>
            {!consent && <p className="mt-2 text-center text-[11px] text-slate-400">Necesitas aceptar el consentimiento para continuar.</p>}
          </form>
        </div>
      </section>

      <section id="preguntas" className="section-pad bg-white"><div className="container-site"><div className="mx-auto mb-10 max-w-2xl text-center"><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#a7792b]">Resolvemos tus dudas</span><h2 className="mt-3 text-3xl font-extrabold text-[#09264d] sm:text-[40px]">Preguntas frecuentes</h2></div><div className="mx-auto max-w-3xl divide-y divide-slate-200">{faqs.map(({q,a})=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#09264d] marker:hidden">{q}<ChevronDown className="shrink-0 transition group-open:rotate-180" size={19}/></summary><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">{a}</p></details>)}</div></div></section>

      <section className="bg-[#f4efe4] py-14"><div className="container-site flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"><div><h2 className="text-2xl font-extrabold text-[#09264d] sm:text-3xl">La tranquilidad comienza con una conversación.</h2><p className="mt-2 text-sm text-slate-600">Estamos para ayudarte a explorar tus opciones de protección.</p></div><a href={waLink("Hola, CISCO Seguros. Quiero recibir asesoría personalizada.")} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#09264d] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#123b6a]"><MessageCircle size={17}/> Contactar asesor</a></div></section>

      <footer id="privacidad" className="bg-[#061a33] py-12 text-blue-100">
        <div className="container-site grid gap-9 md:grid-cols-[1.3fr_1fr_1fr]">
          <div><div className="flex items-center gap-3"><Image src="/logo-cisco.png" alt="CISCO Seguros" width={70} height={70} className="rounded-lg bg-white object-contain"/><div><strong className="text-xl tracking-[.16em] text-white">CISCO</strong><div className="text-[10px] tracking-[.4em] text-[#e6c477]">SEGUROS</div></div></div><p className="mt-4 max-w-sm text-sm leading-6 text-blue-200/80">Protegemos lo que más importa. Asesoría personalizada para personas, familias y empresas en Hermosillo, Sonora.</p></div>
          <div><h3 className="font-bold text-white">Explora</h3><a className="mt-3 block text-sm text-blue-200 hover:text-[#e6c477]" href="#soluciones">Seguros personales y familiares</a><a className="mt-2 block text-sm text-blue-200 hover:text-[#e6c477]" href="#empresas">Soluciones empresariales</a><a className="mt-2 block text-sm text-blue-200 hover:text-[#e6c477]" href="#cotizar">Solicitar asesoría</a></div>
          <div><h3 className="font-bold text-white">Contacto</h3><a href={waLink("Hola, CISCO Seguros. Quiero información.")} target="_blank" rel="noreferrer" className="mt-3 block text-sm text-blue-200 hover:text-[#e6c477]">WhatsApp: 662 168 0616</a><p className="mt-2 text-sm text-blue-200">Hermosillo, Sonora, México</p><p className="mt-4 text-xs leading-5 text-blue-200/70">Aviso de privacidad: esta sección debe sustituirse por el aviso integral aprobado antes de publicar y recopilar datos personales.</p></div>
        </div>
        <div className="container-site mt-9 border-t border-white/15 pt-5 text-[10px] leading-5 text-blue-200/60">© {new Date().getFullYear()} CISCO Seguros. Todos los derechos reservados. Este sitio es informativo y no constituye oferta vinculante, contrato, garantía de cobertura ni documento oficial de GNP. Los productos, coberturas, exclusiones, tarifas y aceptación están sujetos a términos y condiciones de la aseguradora correspondiente. El uso de marcas y materiales de terceros requiere las autorizaciones aplicables. Completar datos del asesor, autorizaciones y aviso de privacidad antes de publicar.</div>
      </footer>

      <a href={waLink("Hola, CISCO Seguros. Quiero recibir asesoría.")} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp" className="fixed bottom-5 right-5 z-50 hidden items-center gap-2 rounded-full bg-[#168653] px-5 py-4 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-1 sm:flex"><MessageCircle size={19}/> Hablar con un asesor</a>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white p-3 shadow-[0_-8px_25px_#102c4b12] sm:hidden"><a href={waLink("Hola, CISCO Seguros. Quiero recibir asesoría.")} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#168653] px-4 py-3 text-sm font-extrabold text-white"><MessageCircle size={18}/> Hablar por WhatsApp</a></div>
    </main>
  );
}
