import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Shot } from '@/components/Shot';
import { APP_URL, BASE, PORTFOLIO_URL, REPO_URL } from '@/lib/base';

// Every line is backed by the app (LorenGrz/FraudDetector): its frontend pages, its precalculated
// responses in frontend/mock/ and backend/endpoints/anomalias_clientes.py.
const STEPS = [
  {
    title: 'Abrí el panel',
    body: 'Inicio muestra cuántos clientes, transacciones y sospechosos hay, y cómo se reparten los montos.',
  },
  {
    title: 'Pasá a Reportes',
    body: 'La tabla lista los 351 clientes sospechosos y, al lado de cada uno, por qué lo marcaron.',
  },
  {
    title: 'Buscá un cliente',
    body: 'El buscador filtra por ID, nombre, apellido o motivo. Clientes, Transacciones y Cajeros traen el suyo.',
  },
];

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'Cruza tres modelos antes de marcar',
    body: 'Un cliente queda sospechoso solo si al menos dos de los tres coinciden.',
  },
  {
    title: 'Muestra el motivo de cada sospecha',
    body: 'El reporte dice qué modelos lo detectaron y si hubo montos o tiempos fuera de lo común.',
  },
  {
    title: 'Trabaja sin fraudes confirmados',
    body: 'Busca lo que se aleja de lo normal, sin ejemplos previos de fraude.',
  },
  {
    title: 'Recorre clientes, cajeros y transacciones',
    body: 'Cada uno tiene su tabla, con buscador y páginas.',
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

function TryButton() {
  return (
    <a href={APP_URL} className="btn btn--primary">
      Probar la app
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 text-xl font-bold">
            <Image src={`${BASE}/favicon.svg`} alt="" width={36} height={36} />
            <span className="hidden sm:inline">Fraud Detector</span>
          </span>
          <TryButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: the name, the pitch, the main action and the app itself. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
            <div className="hero-text flex flex-col items-start gap-6">
              <h1 id="hero-h" className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04]">
                Detección de fraude bancario <span className="text-acento">en 173.242 transacciones</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-texto/80">
                Tres modelos revisan a cada cliente y lo marcan sospechoso cuando al menos dos coinciden. El panel
                muestra los totales y la lista de sospechosos, con el motivo de cada uno.
              </p>
              <TryButton />
              <p className="text-sm text-apagado">
                Con el Wisabi Bank Dataset de Kaggle: 8.819 clientes y 50 cajeros de Nigeria.
              </p>
            </div>
            <Shot
              file="dashboard.png"
              alt="Dashboard de Fraud Detector: 8.819 clientes, 173.242 transacciones y 351 clientes sospechosos, con los gráficos de montos."
              width={1440}
              height={900}
              priority
            />
          </div>
        </section>

        {/* How a review goes; the only screenshots left are in the hero and the features. */}
        <section id="como-funciona" className="section justify-center bg-tarjeta" style={screens(1)}>
          <div className="wrap">
            <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">Una revisión en 3 pasos</h2>
            <p className="mt-4 max-w-xl text-lg text-texto/80">
              No hace falta cuenta: la demo abre en el navegador con el análisis ya calculado.
            </p>
            <ol className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-12">
              {STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-5">
                  <h3 className="contents">
                    <span className="row-span-2 text-3xl font-bold leading-none text-acento">{i + 1}</span>
                    <span className="text-lg font-semibold">{step.title}</span>
                  </h3>
                  <p className="col-start-2 mt-1 text-texto/80">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="funciones" className="section" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">Lo que trae Fraud Detector</h2>
              <p className="mt-4 max-w-xl text-lg text-texto/80">
                Revisa a los 8.819 clientes del dataset y deja a la vista a los que se salen de lo normal.
              </p>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {FEATURES.map((f) => (
                  <li key={f.title} className="rounded-3xl border border-borde bg-tarjeta p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-1.5 text-texto/80">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Shot
              file="reportes.webp"
              alt="Reporte de clientes sospechosos: cada fila trae el ID, el nombre y los motivos, como Detectado por LOF o Detectado por K-Means."
              width={2200}
              height={1640}
              className="lg:mt-2"
            />
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen, on the app's navy sidebar colour */}
      <footer className="footer closing section ground-barra" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="close-h" className="max-w-3xl text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight">
                Probá Fraud Detector en el navegador
              </h2>
              <p className="mt-4 max-w-xl text-lg text-fondo/80">
                La demo abre con el análisis ya calculado, sin cuenta ni instalación. El código está en GitHub.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <TryButton />
                <a href={REPO_URL} className="btn btn--secondary">
                  Ver el código
                </a>
              </div>
            </div>
            <Image src={`${BASE}/favicon.svg`} alt="" width={240} height={240} className="hidden lg:block" />
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-[#334155] pt-8 text-sm text-fondo/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
