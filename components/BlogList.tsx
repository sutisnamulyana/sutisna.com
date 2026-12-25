'use client'
import { useEffect, useState } from 'react'

interface Item { href: string; title: string; lang: string; topic: string; day: string; date: string }

export function BlogList({ lang, items, title, topics, topicsLabel, allLanguages }: {
  lang: string; items: Item[]; title: string; topics: { key: string; name: string }[]; topicsLabel: string; allLanguages: string
}) {
  const own = items.some(i => i.lang === lang)
  const [every, setEvery] = useState(!own)
  const [topic, setTopic] = useState('')

  // Turned on earlier, on this or another language's blog.
  useEffect(() => { try { if (localStorage.allLanguages) setEvery(true) } catch {} }, [])
  const toggle = (on: boolean) => {
    setEvery(on)
    try { if (on) localStorage.allLanguages = '1'; else localStorage.removeItem('allLanguages') } catch {}
  }

  // A topic name elsewhere on the site links to #topic.
  useEffect(() => {
    const fromHash = () => {
      const key = location.hash.slice(1)
      if (!items.some(i => i.topic === key)) return
      setTopic(key)
      if (!items.some(i => i.topic === key && i.lang === lang)) setEvery(true)
    }
    fromHash()
    addEventListener('hashchange', fromHash)
    return () => removeEventListener('hashchange', fromHash)
  }, [items, lang])

  const inLanguage = (i: Item) => every || i.lang === lang
  const available = topics.filter(t => !t.key || items.some(i => inLanguage(i) && i.topic === t.key))
  // Up to 3 topics (not counting "All") fit as buttons; more, or a small screen, gets a dropdown.
  const few = available.filter(t => t.key).length <= 3
  const selected = available.some(t => t.key === topic) ? topic : ''
  const visible = (i: Item) => inLanguage(i) && (!selected || i.topic === selected)
  const years = [...new Set(items.map(i => i.day.slice(0, 4)))]

  return (
    <>
      <div className="blog-head">
        <h1 className="page-title">{title}</h1>
        {few && (
          <fieldset className="by-topic">
            <legend className="sr-only">{topicsLabel}</legend>
            {available.map(t => (
              <label key={t.key}>
                <input type="radio" name="topic" value={t.key} checked={selected === t.key} onChange={() => setTopic(t.key)} />{t.name}
              </label>
            ))}
          </fieldset>
        )}
        <label className={few ? 'topic-pick small-only' : 'topic-pick'}>{topicsLabel}
          <span>
            <select value={selected} onChange={e => setTopic(e.target.value)}>
              {available.map(t => <option key={t.key} value={t.key}>{t.name}</option>)}
            </select>
          </span>
        </label>
        {own && (
          <label className="switch">{allLanguages}
            <input type="checkbox" role="switch" checked={every} onChange={e => toggle(e.target.checked)} />
          </label>
        )}
      </div>
      {years.map(year => {
        const list = items.filter(i => i.day.startsWith(year))
        return (
          <section className="group" key={year} hidden={!list.some(visible)}>
            <h2 className="year">{year}</h2>
            <ul className="posts">
              {list.map(i => (
                <li key={i.href} hidden={!visible(i)}>
                  <a href={i.href} lang={i.lang === lang ? undefined : i.lang}>{i.title}</a>
                  <time dateTime={i.day}>{i.date}</time>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}
