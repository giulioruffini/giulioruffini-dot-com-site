import { createFileRoute, Link } from '@tanstack/react-router'
import { pageHead } from '@/lib/seo'
import { allBlogs } from 'content-collections'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Starfield } from '@/components/Starfield'

export const Route = createFileRoute('/')({
  head: () => pageHead({ description: 'Theoretical physicist and computational neuroscientist studying cognition and consciousness through algorithmic information theory — Kolmogorov Theory.', path: '/' }),
  component: Home,
})

const news = [
  {
    date: 'January 2027',
    title: 'New preprint: The evolution of regulation in Daisyworld (Ruffini, Castaldo)',
    href: 'https://doi.org/10.5281/zenodo.25896159',
    links: [{ label: 'Code', href: 'https://github.com/giulioruffini/WP0288-daisyworld-regulation' }, { label: 'Simulator', href: '/gaia/simulator.html' }],
  },
  {
    date: 'December 2026',
    title: 'New title and version 0.5.0 of a KT preprint: Stable Patterns under Information Exchange: The Algorithmic Persistence Balance (first titled What Flows When Information Is Conserved?)',
    href: 'https://doi.org/10.5281/zenodo.21976830',
    links: [],
  },
  {
    date: 'December 2026',
    title: 'The Alice and Bob game, a companion to Daisyworld. Two players share a room and test what they retain from past weather.',
    href: '/gaia/alice-and-bob.html',
    links: [],
  },
  {
    date: 'December 2026',
    title: 'Daisyworld simulator: evolve your own Gaia in the browser, with health, death and bare ground',
    href: '/gaia/simulator.html',
    links: [],
  },
  {
    date: 'December 2026',
    title: 'Home-based transcranial direct current stimulation in children and adolescents with ADHD: a randomized sham-controlled clinical trial, published in JAMA Network Open 9, e2646972',
    href: 'https://doi.org/10.1001/jamanetworkopen.2026.46972',
    links: [],
  },
  {
    date: 'December 2026',
    title: 'Interactive demo: A thermostat made of daisies, a Daisyworld in which the regulation of temperature evolves in the browser',
    href: '/gaia/index.html',
    links: [],
  },
  {
    date: 'December 2026',
    title: 'The cortical column as a tuned receiver: a network mechanism for temporal-interference stimulation (Ruffini, Salvador, Mercadal, de Palma Aristides, Castaldo, Canals, Mirasso), version 0.14.0',
    href: 'https://doi.org/10.5281/zenodo.21009618',
    links: [{ label: 'Code', href: 'https://github.com/giulioruffini/TI-demodulation-paper' }, { label: 'Interactive essay', href: '/blogs/the-beat-between-two-currents-blog.html' }],
  },
  {
    date: 'December 2026',
    title: 'New preprint: Nonlinear frequency mixing as a mechanism for the generation of infra-slow oscillations in coupled neural mass models (Just, Mercadal, Ruffini)',
    href: 'https://doi.org/10.64898/2026.12.02.770783',
    links: [],
  },
  {
    date: 'December 2026',
    title: 'Generation and transmission of infraslow fluctuations shape BOLD connectivity in whole-brain models (Ruffini, Castaldo, Páscoa dos Santos, Mercadal), version 0.5.2',
    href: 'https://doi.org/10.5281/zenodo.24141602',
    links: [{ label: 'Code', href: 'https://github.com/giulioruffini/WP0184-infraslow-bold-connectivity' }],
  },
  {
    date: 'November 2026',
    title: 'New preprint: Frequency-selective responses to temporal interference stimulation in hippocampal neurons (Aristides, Gollo, Castaldo, Ruffini, Canals, Mirasso)',
    href: 'https://doi.org/10.64898/2026.11.24.768895',
    links: [],
  },
  {
    date: 'November 2026',
    title: 'Three KT preprints: What Must a Brain Simulation Retain to Preserve Experience?, Physical Computation and Finite Information, and One Function, Many Programs?',
    href: 'https://doi.org/10.5281/zenodo.24280672',
    links: [
      { label: 'Brain simulation', href: 'https://doi.org/10.5281/zenodo.24280672' },
      { label: 'Hypercomputation', href: 'https://doi.org/10.5281/zenodo.24281423' },
      { label: 'Near-minimal programs', href: 'https://doi.org/10.5281/zenodo.24281535' },
    ],
  },
  {
    date: 'October 2026',
    title: 'The Good Algorithmic Regulator Theorem — Model It, Transmit It, or Leave It in the World, published in Entropy 28, 1182',
    href: 'https://doi.org/10.3390/e28111182',
    links: [
      { label: 'Preprints.org', href: 'https://doi.org/10.20944/preprints202609.1967.v1' },
      { label: 'Zenodo', href: 'https://doi.org/10.5281/zenodo.21840363' },
    ],
  },
  {
    date: 'October 2026',
    title: 'From "More Is Different" to Algorithmic Emergence — published in Entropy 28, 1090',
    href: 'https://doi.org/10.3390/e28101090',
    links: [
      { label: 'Preprints.org', href: 'https://doi.org/10.20944/preprints202607.0210.v1' },
      { label: 'Code and examples', href: 'https://github.com/giulioruffini/WP0007-algorithmic-emergence' },
    ],
  },
  {
    date: 'October 2026',
    title: 'New preprint: cyto7, an open, vertex-level cortical type atlas of the human cortex',
    href: 'https://doi.org/10.64898/2026.10.01.755866',
    links: [{ label: 'Zenodo', href: 'https://doi.org/10.5281/zenodo.23063166' }],
  },
  {
    date: 'September 2026',
    title: 'The Rosetta Stone of Neural Mass Models, published in Physics Reports 1189, 1–49',
    href: 'https://doi.org/10.1016/j.physrep.2026.05.004',
    links: [
      { label: 'Interactive companion site', href: 'https://bcom-foundation.github.io/bcom-rosetta-stone-web/' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2512.10982' },
    ],
  },
  {
    date: 'September 2026',
    title: 'Compositional Symmetry as Compression: Lie-Pseudogroup Structure in Algorithmic Agents, published in PMLR 282 (NeurIPS Workshop on Symmetry and Geometry in Neural Representations)',
    href: 'https://proceedings.mlr.press/v282/ruffini26a.html',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2510.10586' }],
  },
  {
    date: 'September 2026',
    title: 'New preprint: A whole-brain modeling framework for tDCS montage optimization in drug-resistant epilepsy',
    href: 'https://doi.org/10.64898/2026.09.22.26363221',
    links: [{ label: 'medRxiv', href: 'https://www.medrxiv.org/content/10.64898/2026.09.22.26363221v1' }],
  },
  {
    date: 'September 2026',
    title: 'New preprint: Large-Language Models as a Cognitive Virus, with Ricard Solé and colleagues',
    href: 'https://arxiv.org/abs/2609.03344',
    links: [{ label: 'Preprints.org', href: 'https://doi.org/10.20944/preprints202609.1536.v1' }],
  },
  {
    date: 'August 2026',
    title: 'New preprint: Persistent infection and chronic neurological disease — reservoirs, CNS seeding, entrenchment, and neural erosion',
    href: 'https://doi.org/10.5281/zenodo.22131446',
    links: [],
  },
  {
    date: 'August 2026',
    title: 'New preprint: From Kolmogorov to Free Energy — data compression as a common problem for AIT, MDL, Bayes, and the FEP',
    href: 'https://doi.org/10.5281/zenodo.22084394',
    links: [],
  },
  {
    date: 'August 2026',
    title: 'Two KT preprints: Pattern, Persist! (review article) and What Flows When Information Is Conserved? (now Stable Patterns under Information Exchange)',
    href: 'https://doi.org/10.5281/zenodo.22033426',
    links: [
      { label: 'Pattern, Persist!', href: 'https://doi.org/10.5281/zenodo.22033426' },
      { label: 'Stable Patterns under Information Exchange', href: 'https://doi.org/10.5281/zenodo.21976830' },
    ],
  },
  {
    date: 'August 2026',
    title: 'Variational autoencoder for explainable seizure onset phases detection (Capallera, Mercadal, Bartolomei, Ruffini), published in Journal of Neural Engineering 23, 046004',
    href: 'https://doi.org/10.1088/1741-2552/ae7d56',
    links: [],
  },
  {
    date: 'July 2026',
    title: 'Cross-Frequency Coupling as a Neural Substrate for Prediction Error Evaluation, published in Neural Computation 38, 1299–1343',
    href: 'https://doi.org/10.1162/neco.a.1537',
    links: [{ label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2025.03.19.644090v3' }],
  },
  {
    date: 'June 2026',
    title: 'Restoring oscillatory dynamics in Alzheimer\'s disease — a laminar whole-brain model of serotonergic psychedelic effects, published in Network Neuroscience 10, 303–328',
    href: 'https://doi.org/10.1162/netn.a.540',
    links: [{ label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2024.12.15.628565v4' }],
  },
  {
    date: 'April 2026',
    title: 'Emergence of multifrequency activity in a laminar neural mass model, published in PLoS Computational Biology 22, e1014022',
    href: 'https://doi.org/10.1371/journal.pcbi.1014022',
    links: [],
  },
  {
    date: 'January 2026',
    title: 'Fast interneuron dysfunction in the laminar neural mass model reproduces Alzheimer\'s oscillatory biomarkers, published in Human Brain Mapping 47, e70428',
    href: 'https://doi.org/10.1002/hbm.70428',
    links: [{ label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2025.03.26.645407v1' }],
  },
  {
    date: 'December 2025',
    title: 'Talk: The Algorithmic Weltanschauung: An Algorithmic, Platonic Perspective, for the Symposium on the Platonic Space organized by Michael Levin and Hananel Hazan',
    href: 'https://thoughtforms.life/platonic-space-giulio-ruffini/',
    links: [{ label: 'Video', href: 'https://www.youtube.com/watch?v=b0wxfjpxB60' }, { label: 'Slides', href: 'https://thoughtforms.life/wp-content/uploads/2025/08/SLIDES_Platonia_Dec2025-v2-annotated-reduced.pdf' }],
  },
  {
    date: 'October 2025',
    title: 'Personalized whole-brain models of seizure propagation (Lopez-Sola, Mercadal, Lleal-Custey, Salvador, Sanchez-Todo, Wendling, Bartolomei, Ruffini), published in Journal of Neural Engineering 22, 056019',
    href: 'https://doi.org/10.1088/1741-2552/ae08e9',
    links: [{ label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2025.05.15.654238v3' }],
  },
]

function Home() {
  const recentPosts = [...allBlogs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 px-8 overflow-hidden">
        {/* Background decorative lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute top-1/4 right-0 w-px h-64 opacity-20"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--champagne), transparent)' }}
          />
          <div
            className="absolute bottom-1/3 left-16 w-px h-48 opacity-10"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--ash), transparent)' }}
          />
          <div
            className="absolute top-1/3 left-0 w-64 h-px opacity-25"
            style={{ background: 'linear-gradient(to right, transparent, var(--lime), transparent)' }}
          />
          <Starfield />
        </div>

        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text block */}
            <div className="lg:col-span-7">
              <p
                className="section-label mb-8 animate-fade-in"
                style={{ animationDelay: '0.1s' }}
              >
                Physicist · Computational Neuroscientist · Founder
              </p>

              <h1
                className="font-display animate-fade-up"
                style={{
                  fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
                  lineHeight: '0.95',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                  color: 'var(--paper)',
                  animationDelay: '0.2s',
                }}
              >
                Giulio
                <br />
                <span style={{ color: 'var(--champagne)', fontStyle: 'italic' }}>Ruffini</span>
              </h1>

              <div
                className="mt-8 animate-fade-up"
                style={{ animationDelay: '0.4s' }}
              >
                <div className="gold-line w-24 mb-8" />
                <p
                  className="font-display max-w-xl"
                  style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.4, color: 'var(--champagne-light)' }}
                >
                  Follow these to build a new democracy —<br />
                  worry not about form, hardware, or language,<br />
                  and remember,<br />
                  <span style={{ color: 'var(--lime)' }}>we are all One.</span>
                </p>
                <Link
                  to="/art"
                  className="inline-block mt-5 text-xs tracking-widest uppercase nav-link"
                  style={{ color: 'var(--lime)', letterSpacing: '0.12em' }}
                >
                  from “Algorithmic democracy”
                </Link>
                <p
                  className="text-base leading-relaxed max-w-lg mt-8"
                  style={{ color: 'var(--smoke)', fontWeight: 300 }}
                >
                  Theoretical physicist and computational neuroscientist exploring cognition and
                  consciousness through algorithmic information theory —{' '}
                  <span style={{ color: 'var(--ash)' }}>Kolmogorov Theory</span>. BCOM · Neuroelectrics · Starlab.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-4 mt-10 animate-fade-up"
                style={{ animationDelay: '0.55s' }}
              >
                <Link
                  to="/kt"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-wider uppercase transition-all duration-300"
                  style={{
                    background: 'var(--champagne)',
                    color: 'var(--ink)',
                    letterSpacing: '0.1em',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--champagne-light)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--champagne)' }}
                >
                  Kolmogorov Theory <ArrowRight size={14} />
                </Link>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-wider uppercase border transition-all duration-300"
                  style={{
                    borderColor: 'rgba(138,148,166,0.4)',
                    color: 'var(--ash)',
                    letterSpacing: '0.1em',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--champagne)'
                    e.currentTarget.style.color = 'var(--champagne)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(138,148,166,0.4)'
                    e.currentTarget.style.color = 'var(--ash)'
                  }}
                >
                  Resume
                </Link>
              </div>
            </div>

            {/* Hero image */}
            <div
              className="lg:col-span-5 animate-fade-in"
              style={{ animationDelay: '0.7s' }}
            >
              <figure className="relative">
                <div
                  className="relative overflow-hidden"
                  style={{ isolation: 'isolate', border: '1px solid rgba(68,115,251,0.25)' }}
                >
                  <img
                    src="/kt-brain-broccoli.webp"
                    width={960}
                    height={1006}
                    alt="Two hands holding a brain and a Romanesco broccoli against a blackboard of Kolmogorov Theory equations"
                    className="block w-full"
                    style={{ filter: 'grayscale(1) contrast(1.05) brightness(0.95)' }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, var(--champagne) 0%, var(--lime) 100%)',
                      mixBlendMode: 'color',
                      opacity: 0.85,
                    }}
                  />
                </div>
                <figcaption className="mt-3 text-xs italic" style={{ color: 'var(--smoke)' }}>
                  Brain and Romanesco — persistent patterns, world-models, and the simple rules that generate them.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
            style={{ animationDelay: '1.2s' }}
          >
            <span className="section-label text-xs" style={{ color: 'var(--smoke)' }}>Scroll</span>
            <div
              className="w-px h-12"
              style={{ background: 'linear-gradient(to bottom, var(--smoke), transparent)' }}
            />
          </div>
        </div>
      </section>

      {/* News flash */}
      <section className="px-8 py-16 border-t" style={{ borderColor: 'rgba(138,148,166,0.1)', background: 'rgba(13,21,51,0.4)' }}>
        <div className="max-w-6xl mx-auto">
          <p className="section-label mb-8">News</p>
          <ul className="space-y-6">
            {news.map(item => (
              <li key={item.title} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <time
                  className="shrink-0 text-xs tracking-wider uppercase sm:w-28"
                  style={{ color: 'var(--smoke)', letterSpacing: '0.08em' }}
                >
                  {item.date}
                </time>
                <div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link text-base"
                    style={{ color: 'var(--paper)', fontWeight: 300 }}
                  >
                    {item.title}
                  </a>
                  {item.links.length > 0 && (
                    <span className="ml-3 text-sm">
                      {item.links.map((l, i) => (
                        <span key={l.href}>
                          {i > 0 && <span style={{ color: 'var(--smoke)' }}> · </span>}
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-link"
                            style={{ color: 'var(--champagne)' }}
                          >
                            {l.label}
                          </a>
                        </span>
                      ))}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About strip */}
      <section className="px-8 py-24 border-t" style={{ borderColor: 'rgba(138,148,166,0.1)' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="section-label mb-4">About</p>
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, lineHeight: 1.1, color: 'var(--paper)' }}
            >
              Science meets<br />
              <span style={{ fontStyle: 'italic', color: 'var(--champagne)' }}>engineering</span>
            </h2>
          </div>
          <div className="lg:col-span-8 lg:pt-12">
            <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--ash)', fontWeight: 300 }}>
              My PhD was in theoretical physics — the quantization of constrained systems, a toy
              model for quantum gravity. After a decade working on satellite remote sensing and
              GNSS reflectometry for the European Space Agency, I turned to the hardest object I
              could find: the brain.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)', fontWeight: 300 }}>
              That arc — from physics, through engineering, to neuroscience — converges on one idea:
              minds are algorithmic agents that survive by compressing their world. Kolmogorov Theory
              develops this rigorously; neurotwins and brain stimulation put it to work in the clinic.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {['Kolmogorov Theory', 'Algorithmic Information Theory', 'Consciousness', 'Brain Modeling', 'Neuromodulation', 'EEG / tES'].map(tag => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 border tracking-wider uppercase"
                  style={{ borderColor: 'rgba(68,115,251,0.25)', color: 'var(--champagne)', letterSpacing: '0.08em' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent writing */}
      {recentPosts.length > 0 && (
        <section className="px-8 py-24 border-t" style={{ borderColor: 'rgba(138,148,166,0.1)', background: 'rgba(13,21,51,0.4)' }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="section-label mb-3">Writing</p>
                <h2
                  className="font-display"
                  style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 300, color: 'var(--paper)' }}
                >
                  Recent thoughts
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm nav-link"
                style={{ color: 'var(--champagne)' }}
              >
                All posts <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-0 divide-y" style={{ borderColor: 'rgba(138,148,166,0.1)' }}>
              {recentPosts.map((post, i) => {
                const isExternal = Boolean(post.externalUrl)
                const inner = (
                  <>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span
                        className="font-display text-4xl font-light opacity-20 group-hover:opacity-40 transition-opacity"
                        style={{ color: 'var(--champagne)' }}
                      >
                        0{i + 1}
                      </span>
                      <time className="text-xs tracking-wider uppercase" style={{ color: 'var(--smoke)', letterSpacing: '0.08em' }}>
                        {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </time>
                    </div>
                    <h3
                      className="font-display text-2xl font-light group-hover:text-gold-light transition-colors"
                      style={{ color: 'var(--paper)' }}
                    >
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm" style={{ color: 'var(--smoke)' }}>{post.summary}</p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="mt-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: 'var(--champagne)' }}
                  />
                  </>
                )
                const className =
                  'group flex items-start justify-between py-7 gap-8 transition-all duration-300'
                return isExternal ? (
                  <a
                    key={post._meta.path}
                    href={post.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                    style={{ borderColor: 'rgba(138,148,166,0.1)' }}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={post._meta.path}
                    to="/blog/$slug"
                    params={{ slug: post._meta.path }}
                    className={className}
                    style={{ borderColor: 'rgba(138,148,166,0.1)' }}
                  >
                    {inner}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-8 py-24">
        <div className="max-w-6xl mx-auto text-center">
          <p className="section-label mb-6">Get in touch</p>
          <h2
            className="font-display mb-8"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', fontWeight: 300, color: 'var(--paper)', lineHeight: 1 }}
          >
            Let's collaborate
          </h2>
          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: 'var(--ash)', fontWeight: 300 }}>
            Whether it's a research question, a project proposal, or a speaking invitation —
            I'm always glad to hear from curious minds.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 text-sm tracking-widest uppercase border transition-all duration-300"
            style={{
              borderColor: 'var(--champagne)',
              color: 'var(--champagne)',
              letterSpacing: '0.12em',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--champagne)'
              e.currentTarget.style.color = 'var(--ink)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--champagne)'
            }}
          >
            Send a message <ExternalLink size={14} />
          </Link>
        </div>
      </section>
    </div>
  )
}
