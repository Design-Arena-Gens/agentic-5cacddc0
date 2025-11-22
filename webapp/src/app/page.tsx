import {
  automationPipeline,
  channelPlaybooks,
  weeklySprints,
  optimisationLeviers,
  toolingStack,
} from "@/data/plan";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 md:px-10 lg:px-16">
      <section className="grid gap-8 rounded-3xl bg-[rgba(16,16,28,0.75)] px-6 py-12 shadow-[0_60px_120px_rgba(0,0,0,0.45)] backdrop-blur md:grid-cols-[1.2fr_0.8fr] md:px-12 md:py-16">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.15)] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.72)]">
            Plan opérationnel 30 jours
          </span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
            Automatisez la diffusion de vos vidéos pour TikTok, YouTube, Instagram et au-delà.
          </h1>
          <p className="text-base text-[rgba(255,255,255,0.72)] md:text-lg">
            Ce playbook vous guide du dépôt de votre vidéo master jusqu&apos;à la programmation
            multi-plateformes, l&apos;optimisation continue et la planification stratégique des 30
            prochains jours. Tout est pensé pour maximiser l&apos;engagement et industrialiser votre
            production sans perdre l&apos;intention créative.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(12,12,22,0.85)] p-6 text-sm text-[rgba(255,255,255,0.72)]">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[rgba(255,255,255,0.64)]">
              Objectifs clés
            </h2>
            <ul className="mt-3 space-y-2 text-base font-medium text-white">
              <li>🎯 Rétention moyenne &gt; 75% sur les 10 premières secondes</li>
              <li>📈 30 contenus cross-plateformes programmés</li>
              <li>🤖 Automations actives pour scripts, montages, posts</li>
              <li>🧠 Boucle d&apos;analyse unifiée et décisions data-driven</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[rgba(255,255,255,0.64)]">
              Stack recommandée
            </h3>
            <p className="mt-2 text-sm leading-relaxed">
              Notion, Descript, CapCut, Canva Bulk Create, Zapier/Make, Buffer/Metricool, Looker Studio, API
              OpenAI &amp; YouTube.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-10">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Pipeline d&apos;automatisation post-production
            </h2>
            <p className="text-base text-[rgba(255,255,255,0.72)]">
              De l&apos;upload du master à la boucle d&apos;analyse, chaque étape est orchestrée par des
              automatisations fiables pour accélérer la mise en ligne multi-plateformes.
            </p>
          </div>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {automationPipeline.map((step, index) => (
            <article
              key={step.id}
              className="group relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(16,16,28,0.7)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[rgba(110,241,214,0.65)]"
            >
              <div className="absolute right-6 top-6 text-4xl font-semibold text-[rgba(255,255,255,0.08)]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="text-xl font-semibold text-white">{step.nom}</h3>
              <p className="mt-3 text-sm text-[rgba(255,255,255,0.72)]">{step.resultat}</p>
              <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(110,241,214,0.9)]">
                Actions clés
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[rgba(255,255,255,0.72)]">
                {step.actions.map((action) => (
                  <li key={action} className="flex gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#6ef1d6]" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {step.outils.map((outil) => (
                  <span
                    key={outil}
                    className="rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.04)] px-3 py-1 text-xs font-medium uppercase tracking-wide text-[rgba(255,255,255,0.72)]"
                  >
                    {outil}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-10">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Playbooks par canal
            </h2>
            <p className="text-base text-[rgba(255,255,255,0.72)]">
              Cadence, formats, automatisations dédiées et leviers d&apos;optimisation pour aligner chaque
              plateforme sur vos KPI business.
            </p>
          </div>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {channelPlaybooks.map((playbook) => (
            <article
              key={playbook.canal}
              className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(16,16,28,0.7)] p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-white">{playbook.canal}</h3>
                <span className="rounded-full border border-[rgba(110,241,214,0.4)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(110,241,214,0.9)]">
                  Cadence
                </span>
              </div>
              <p className="mt-3 text-sm text-[rgba(255,255,255,0.72)]">{playbook.cadence}</p>
              <div className="mt-5 space-y-4 text-sm text-[rgba(255,255,255,0.78)]">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.5)]">
                    Formats signatures
                  </h4>
                  <p className="mt-2">{playbook.formats}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.5)]">
                    Automatisation
                  </h4>
                  <p className="mt-2">{playbook.automatisation}</p>
                </div>
              </div>
              <div className="mt-5 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.5)]">
                  Optimisation
                </h4>
                <ul className="space-y-2 text-sm text-[rgba(255,255,255,0.72)]">
                  {playbook.optimisation.map((tip) => (
                    <li key={tip} className="flex gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#6ef1d6]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-10">
        <header className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Calendrier stratégique sur 30 jours
          </h2>
          <p className="text-base text-[rgba(255,255,255,0.72)]">
            4 sprints hebdomadaires orchestrés autour de piliers éditoriaux, avec objectifs chiffrés,
            ressources clés et plan de diffusion quotidien. Chaque jour capitalise sur l&apos;automatisation
            pour libérer du temps dédié au storytelling et à la communauté.
          </p>
        </header>
        <div className="space-y-12">
          {weeklySprints.map((sprint) => (
            <div
              key={sprint.titre}
              className="space-y-6 rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[rgba(16,16,28,0.72)] p-6 md:p-8"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-white md:text-3xl">{sprint.titre}</h3>
                  <p className="mt-2 text-sm text-[rgba(255,255,255,0.72)]">{sprint.objectif}</p>
                </div>
                <div className="rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[rgba(10,10,20,0.9)] p-4 text-sm text-[rgba(255,255,255,0.72)] md:max-w-sm">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-[rgba(110,241,214,0.9)]">
                    Indicateurs
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {sprint.indicateurs.map((indic) => (
                      <li key={indic} className="flex gap-2">
                        <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#6ef1d6]" />
                        <span>{indic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(12,12,22,0.75)] p-4 text-sm text-[rgba(255,255,255,0.74)] md:flex md:items-center md:justify-between">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-[rgba(255,255,255,0.5)]">
                    Ressources clés
                  </h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {sprint.ressources.map((resource) => (
                      <li
                        key={resource}
                        className="rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.04)] px-3 py-1 text-xs font-medium uppercase tracking-wide text-[rgba(255,255,255,0.72)]"
                      >
                        {resource}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {sprint.jours.map((jour) => (
                  <article
                    key={jour.jour}
                    className="relative flex flex-col gap-4 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,18,0.9)] p-5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(110,241,214,0.9)]">
                          Jour {jour.jour}
                        </span>
                        <h4 className="mt-1 text-xl font-semibold text-white">{jour.theme}</h4>
                      </div>
                      <div className="rounded-full border border-[rgba(110,241,214,0.4)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[rgba(255,255,255,0.64)]">
                        {jour.kpi}
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-[rgba(255,255,255,0.74)]">
                      <p className="font-medium text-white">{jour.livrable}</p>
                      <p className="italic text-[rgba(255,255,255,0.7)]">Hook : {jour.accroche}</p>
                      <div>
                        <h5 className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.5)]">
                          Plateformes
                        </h5>
                        <p className="mt-1">{jour.plateforme.join(" • ")}</p>
                      </div>
                      <div>
                        <h5 className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgba(255,255,255,0.5)]">
                          Automatisation
                        </h5>
                        <p className="mt-1">{jour.automatisation}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[rgba(16,16,28,0.7)] p-6 md:p-8">
          <header>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Leviers d&apos;optimisation continus
            </h2>
            <p className="mt-2 text-base text-[rgba(255,255,255,0.72)]">
              Quatre chantiers pour scaler sans perdre la qualité : rétention, engagement, process et
              analyse.
            </p>
          </header>
          <div className="space-y-6">
            {optimisationLeviers.map((levier) => (
              <article
                key={levier.titre}
                className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,18,0.85)] p-5"
              >
                <h3 className="text-xl font-semibold text-white">{levier.titre}</h3>
                <p className="mt-2 text-sm text-[rgba(255,255,255,0.72)]">{levier.description}</p>
                <ul className="mt-3 space-y-2 text-sm text-[rgba(255,255,255,0.78)]">
                  {levier.elements.map((element) => (
                    <li key={element} className="flex gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#6ef1d6]" />
                      <span>{element}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-6 rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[rgba(16,16,28,0.7)] p-6 md:p-8">
          <header>
            <h2 className="text-2xl font-semibold text-white">
              Stack outil consolidée
            </h2>
            <p className="mt-2 text-sm text-[rgba(255,255,255,0.72)]">
              Les briques indispensables pour produire, automatiser, distribuer et mesurer.
            </p>
          </header>
          <div className="space-y-4">
            {toolingStack.map((categorie) => (
              <div
                key={categorie.categorie}
                className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,18,0.85)] p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[rgba(110,241,214,0.9)]">
                  {categorie.categorie}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[rgba(255,255,255,0.78)]">
                  {categorie.solutions.map((solution) => (
                    <li key={solution} className="flex gap-2">
                      <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#6ef1d6]" />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-gradient-to-r from-[rgba(14,37,43,0.85)] via-[rgba(20,58,70,0.9)] to-[rgba(24,90,98,0.9)] p-8 text-white md:p-12">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Prêt à lancer votre studio automatisé ?
          </h2>
          <p className="text-base text-[rgba(255,255,255,0.85)]">
            Bloquez 2 heures pour paramétrer la stack, réalisez votre première captation, puis laissez la
            machine orchestrer les déclinaisons quotidiennes. Chaque vendredi, révisez les insights et
            injectez-les dans votre pipeline : vous créez une boucle vertueuse où la créativité reste au
            centre, amplifiée par l&apos;automatisation.
          </p>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[rgba(255,255,255,0.65)]">
            30 jours • 4 sprints • 1 système
          </p>
        </div>
      </section>
    </main>
  );
}
