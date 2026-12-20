import { useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { searchResources, suggestedSearches } from './search'

export default function SiteSearch({ onOpen }) {
  const dialog = useRef(null)
  const input = useRef(null)
  const [query, setQuery] = useState('')
  const results = searchResources(query)
  const searching = Boolean(query.trim())

  function open() {
    onOpen()
    setQuery('')
    dialog.current.showModal()
    input.current.focus()
  }

  function close() {
    dialog.current.close()
  }

  return <>
    <button type="button" className="pa-search-trigger" aria-label="Search PAGE Africa" aria-haspopup="dialog" onClick={open}>
      <HugeiconsIcon icon={Search01Icon} size={20} aria-hidden="true" />
    </button>
    <dialog className="pa-search-dialog" ref={dialog} aria-labelledby="pa-search-title">
      <div className="pa-search-header">
        <h2 id="pa-search-title">Search PAGE Africa</h2>
        <button type="button" className="pa-search-trigger" aria-label="Close search" onClick={close}>
          <HugeiconsIcon icon={Cancel01Icon} size={20} aria-hidden="true" />
        </button>
      </div>
      <form role="search" onSubmit={event => {
        event.preventDefault()
        dialog.current.querySelector('.pa-search-results a')?.click()
      }}>
        <label className="pa-search-field">
          <HugeiconsIcon icon={Search01Icon} size={20} aria-hidden="true" />
          <input ref={input} type="search" aria-label="Search pages and resources" placeholder="Search pages and resources" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
      </form>
      <div className="pa-search-content">
        {searching ? <>
          <p className="pa-search-status" role="status">{results.length ? results.length + (results.length === 1 ? ' result' : ' results') : 'No results found. Try another search.'}</p>
          <ul className="pa-search-results">
            {results.map(({ title, category, href }) => <li key={href + title}><a href={href} onClick={close}>
              <span><small>{category}</small><strong>{title}</strong></span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={17} aria-hidden="true" />
            </a></li>)}
          </ul>
        </> : <div className="pa-search-suggestions">
          <p>Suggested searches</p>
          <div>{suggestedSearches.map(term => <button type="button" key={term} onClick={() => { setQuery(term); input.current.focus() }}>{term}</button>)}</div>
        </div>}
      </div>
    </dialog>
  </>
}
