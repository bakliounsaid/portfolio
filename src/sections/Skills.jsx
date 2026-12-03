/**
 * Compétences : Backend, Frontend, Bases de données, Outils, IA et automatisation, Gestion de projet – une carte par catégorie.
 */

import Section from '../components/Section'
import Card from '../components/Card'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { useLanguage } from '../context/LanguageContext'
import { SKILL_KEYS } from '../data/translations'

// Icône par catégorie (par défaut : la clé elle-même, cf. Icon.jsx)
const ICONS = { management: 'presentation' }

export default function Skills() {
  const { t } = useLanguage()
  const sk = t.skills || {}
  const blocks = SKILL_KEYS.map((key) => ({ key, icon: ICONS[key] || key, label: sk[key], items: sk[key + 'Items'] || [] }))

  return (
    <Section id="skills" index="03" title={t.skills?.title || 'Compétences'}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blocks.map(({ key, icon, label, items }, i) => (
          <Reveal key={key} delay={(i % 3) * 90} className={key === 'backend' ? 'lg:row-span-2' : ''}>
            <Card className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white shadow-[0_10px_24px_-12px_rgb(var(--g2)/0.9)]">
                  <Icon name={icon} className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-subtle" aria-hidden>
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-fg">{label}</h3>
              <ul className={`mt-4 flex flex-wrap gap-2 ${key === 'backend' ? 'lg:flex-col lg:items-start' : ''}`}>
                {items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-3 py-1.5 text-sm text-muted transition-colors duration-300 hover:border-accent/40 hover:text-fg"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
