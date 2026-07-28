"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import EventCard from "@/components/EventCard";
import FlyerCarousel from "@/components/FlyerCarousel";
import LoadingSpinner from "@/components/LoadingSpinner";
import styles from "./page.module.css";

const PILARES = [
  {
    icon: "🧑‍🎨",
    title: "Cadastro",
    items: [
      "Artistas — área de atuação e bairro",
      "Pontos de Cultura — região e linguagem",
      "Projetos Sociais — região e linguagem",
    ],
    href: "/perfil",
    cor: "var(--color-primary)",
  },
  {
    icon: "📅",
    title: "Calendário Unificado",
    items: [
      "Eventos da comunidade em tempo real",
      "Filtra por categoria, bairro e período",
      "Você mesmo cadastra o seu rolê",
    ],
    href: "/calendario",
    cor: "var(--color-accent)",
  },
  {
    icon: "🗺️",
    title: "Mapeamento Cultural",
    items: [
      "Espaços culturais e coletivos",
      "Gastronomia, pontos históricos e turísticos",
      "Cadastrado pela própria comunidade",
    ],
    href: "/mapa",
    cor: "var(--color-secondary)",
  },
  {
    icon: "📜",
    title: "Editais, Formações e Captação",
    items: [
      "Editais federais, estaduais e municipais",
      "Formações e cursos gratuitos",
      "Como acessar recursos culturais",
    ],
    href: "/editais",
    cor: "var(--color-primary)",
  },
];

// Hook simples de scroll reveal
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function LandingPage() {
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const refPilares  = useReveal();
  const refEventos  = useReveal();
  const refMissao   = useReveal();
  const refFeedback = useReveal();

  useEffect(() => {
    let isMounted = true;

    async function carregarProximosEventos() {
      const hoje = new Date().toISOString().slice(0, 10);
      const { data, error } = await supabase
        .from("eventos")
        .select("*")
        .gte("data_evento", hoje)
        .order("data_evento", { ascending: true })
        .limit(3);

      if (!error && isMounted) setEventos(data || []);
      if (isMounted) setCarregando(false);
    }

    carregarProximosEventos();

    const channel = supabase
      .channel("landing-proximos-eventos")
      .on("postgres_changes", { event: "*", schema: "public", table: "eventos" }, () => {
        carregarProximosEventos();
      })
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.heroEyebrow}>🔥 Da quebrada pra quebrada — Zona Leste SP</span>
            <h1 className={styles.heroTitle}>
              Aqui é a Zona Leste.<br />Aqui tem cultura.
            </h1>
            <p className={styles.heroSubtitle}>
              Cadastre seu perfil, divulgue eventos, marque seu projeto no mapa
              e acesse editais — tudo num lugar só, feito pelas pessoas da quebrada.
            </p>
            <div className={styles.heroActions}>
              <Link href="/registro" className="btn btn-primary">
                Criar minha conta
              </Link>
              <Link href="/calendario" className="btn btn-ghost"
                style={{ background: "rgba(255,246,238,0.15)", color: "#fff6ee", borderColor: "rgba(255,246,238,0.4)" }}>
                Ver Calendário Unificado
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILARES ── */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">O que tem aqui</h2>
          <p className="section-subtitle">
            Ferramentas feitas pra quem faz cultura na Zona Leste — do cadastro ao edital.
          </p>
          <div ref={refPilares} className={`reveal ${styles.pilaresGrid}`}>
            {PILARES.map((pilar, i) => (
              <Link
                key={pilar.title}
                href={pilar.href}
                className={styles.pilarCard}
                style={{ "--pilar-delay": `${i * 0.08}s`, "--pilar-cor": pilar.cor }}
              >
                <span className={styles.pillarIcon}>{pilar.icon}</span>
                <strong className={styles.pilarTitle}>{pilar.title}</strong>
                <ul className={styles.pilarItems}>
                  {pilar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className={styles.pilarArrow}>Acessar →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRÓXIMOS EVENTOS ── */}
      <section className={`section gradient-bg-soft`}>
        <div className="container">
          <div ref={refEventos} className={`reveal ${styles.eventsHeader}`}>
            <div>
              <h2 className="section-title" style={{ marginBottom: 4 }}>
                Próximos rolês
              </h2>
              <p className="text-muted" style={{ margin: 0 }}>
                Calendário Unificado da Zona Leste — atualizado pela comunidade
              </p>
            </div>
            <Link href="/calendario" className="btn btn-outline btn-sm">
              Ver calendário completo
            </Link>
          </div>

          {carregando ? (
            <LoadingSpinner label="Carregando próximos eventos…" />
          ) : eventos.length === 0 ? (
            <div className="empty-state card">
              <p>Nenhum evento futuro cadastrado ainda.</p>
              <Link href="/registro" className="btn btn-primary btn-sm">
                Bora cadastrar o primeiro
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {eventos.map((evento) => (
                <EventCard key={evento.id} evento={evento} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── MISSÃO ── */}
      <section className="section">
        <div className="container">
          <div ref={refMissao} className={`reveal ${styles.missionBlock}`}>
            <h2 className="section-title">
              Cultura que nasce e se{" "}
              <span className="gradient-text">multiplica na Zona Leste</span>
            </h2>
            <p style={{ maxWidth: 680, fontSize: "1.02rem" }}>
              A Zona Leste de São Paulo é um dos territórios mais ricos em produção cultural
              da cidade — saraus, coletivos, escolas de dança, teatro de rua, audiovisual
              independente e muito mais. O Cultura Unificada existe pra dar visibilidade pra
              esse ecossistema, conectar artistas e agentes culturais, e abrir caminho pra
              oportunidades como editais e eventos. Feito da quebrada, pra quebrada.
            </p>
          </div>
        </div>
      </section>

      {/* ── CARROSSEL DE FLYERS ── */}
      <FlyerCarousel />

      {/* ── FEEDBACK / SUGESTÕES ── */}
      <section className="section">
        <div className="container">
          <div ref={refFeedback} className={`reveal ${styles.feedbackBanner}`}>
            <div className={styles.feedbackIcone}>💬</div>
            <div className={styles.feedbackTexto}>
              <h3>Tem uma ideia pra melhorar o app?</h3>
              <p>A gente ouve. Toda sugestão da comunidade é levada a sério.</p>
            </div>
            <Link href="/sugestoes" className="btn btn-primary">
              Deixar sugestão
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="section">
        <div className="container">
          <div className={styles.ctaBanner}>
            <h2 className="section-title" style={{ color: "inherit" }}>
              Entra no Cultura Unificada
            </h2>
            <p style={{ maxWidth: 520, margin: "0 auto 28px", opacity: 0.92 }}>
              Cria sua conta, monta seu perfil e começa a divulgar hoje mesmo. De graça.
            </p>
            <Link href="/registro" className="btn"
              style={{ background: "#fff6ee", color: "var(--color-primary)" }}>
              Criar minha conta
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
