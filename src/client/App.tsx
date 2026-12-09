import { useEffect, useState } from 'preact/hooks'
import type { Item } from '../shared/schemas'
import { api } from './api'

export function App() {
  const [items, setItems] = useState<Item[]>([])
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .list()
      .then(setItems)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Laden fehlgeschlagen'))
  }, [])

  async function add(e: Event) {
    e.preventDefault()
    setError('')
    try {
      await api.create({ title, category, note: '' })
      setTitle('')
      setItems(await api.list())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Anlegen fehlgeschlagen')
    }
  }

  async function toggleDone(item: Item) {
    setError('')
    try {
      await api.update(item.id, { done: !item.done })
      setItems(await api.list())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Aktualisieren fehlgeschlagen')
    }
  }

  async function remove(item: Item) {
    setError('')
    try {
      await api.remove(item.id)
      setItems(await api.list())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Löschen fehlgeschlagen')
    }
  }

  return (
    <main class="mx-auto max-w-2xl p-6">
      <h1 class="text-3xl font-bold text-brand">Meine Fullstack-App</h1>
      <p class="mb-6 text-slate-600">Ändere Titel und Thema in src/client/App.tsx.</p>

      {error && <p class="mb-4 rounded bg-red-100 p-3 text-red-800">{error}</p>}

      <form onSubmit={add} class="my-6 flex flex-wrap gap-2">
        <input
          class="min-w-0 flex-1 rounded border border-slate-300 p-2"
          value={title}
          onInput={(e) => setTitle((e.target as HTMLInputElement).value)}
          placeholder="Titel"
          aria-label="Titel"
          required
        />
        <input
          class="min-w-0 flex-1 rounded border border-slate-300 p-2"
          value={category}
          onInput={(e) => setCategory((e.target as HTMLInputElement).value)}
          placeholder="Kategorie"
          aria-label="Kategorie"
          required
        />
        <button class="rounded bg-brand px-4 py-2 font-semibold text-white" type="submit">
          Hinzufügen
        </button>
      </form>

      <ul class="space-y-3">
        {items.map((item) => (
          <li key={item.id} class="rounded-lg border border-slate-200 p-4 shadow-sm">
            <div class="flex items-start gap-3">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleDone(item)}
                aria-label={`${item.title} erledigt`}
                class="mt-1"
              />
              <div class="min-w-0 flex-1">
                <span class="text-xs uppercase tracking-wide text-slate-500">{item.category}</span>
                <h2 class={`font-semibold ${item.done ? 'text-slate-500 line-through' : ''}`}>
                  {item.title}
                </h2>
                {item.note && <p class="text-sm text-slate-600">{item.note}</p>}
              </div>
              <button
                class="rounded border border-red-300 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50"
                type="button"
                onClick={() => remove(item)}
                aria-label={`${item.title} löschen`}
              >
                Löschen
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
