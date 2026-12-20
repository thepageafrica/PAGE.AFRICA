import Reveal from '../../shared/Reveal'
import { Action, Heading, Picture } from './UI'
import { articleHref, articles, root } from './content'

function ArticleCards({ entries }) {
  return <div className="pa-article-grid">
    {entries.map(article => <Reveal as="article" className="pa-article-card" key={article.slug}>
      <a href={articleHref(article.slug)}>
        {(article.thumbnail || article.cover) && <Picture file={article.thumbnail ?? article.cover.file} alt="" />}
        <div>
          {article.tags?.[0] && <p className="pa-kicker">{article.tags[0]}</p>}
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
        </div>
      </a>
    </Reveal>)}
  </div>
}

export function ArticlesPreview() {
  return <section id="articles" className="pa-section pa-soft"><div className="pa-wrap">
    <div className="pa-split-head">
      <Heading label="PAGE Africa" title="Latest articles">Career readiness, mental wellness, and opportunities for African students.</Heading>
      <Reveal><Action href={root + '/articles'}>Browse articles</Action></Reveal>
    </div>
    {articles.length > 0 && <ArticleCards entries={articles.slice(0, 3)} />}
  </div></section>
}

export function ArticlesPage() {
  return <section className="pa-section"><div className="pa-wrap">
    {articles.length ? <ArticleCards entries={articles} /> : <p>Articles are coming soon.</p>}
  </div></section>
}

export function ArticlePage({ article }) {
  const { title, summary, cover, blocks, tags, author, date } = article
  const moreArticles = articles.filter(entry => entry.slug !== article.slug).slice(0, 3)

  return <>
  <article className="pa-article">
    <header className="pa-article-header">
      <div className="pa-wrap pa-article-measure">
        <a className="pa-text-link" href={root + '/articles'}>← All articles</a>
        {tags?.[0] && <p className="pa-kicker">{tags[0]}</p>}
        <Reveal as="h1" onLoad>{title}</Reveal>
        <p className="pa-article-summary">{summary}</p>
        {(author || date) && <p className="pa-article-meta">{author && 'Written by ' + author}{author && date && ' · '}{date &&
          <time dateTime={date}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))}</time>}</p>}
      </div>
    </header>
    {cover && <figure className="pa-wrap pa-article-cover">
      <Picture file={cover.file} alt={cover.alt} eager />
      {cover.caption && <figcaption>{cover.caption}</figcaption>}
    </figure>}
    <div className="pa-wrap pa-article-measure pa-article-body">
      {blocks.map((block, index) => {
        if (block.type === 'heading') return <h2 key={index}>{block.text}</h2>
        if (block.type === 'subheading') return <h3 key={index}>{block.text}</h3>
        if (block.type === 'list' || block.type === 'ordered-list') {
          const List = block.type === 'ordered-list' ? 'ol' : 'ul'
          return <List key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</List>
        }
        if (block.type === 'image') return <figure key={index}>
          <div className={block.tone === 'blue' ? 'pa-article-figure-blue' : undefined}>
            <Picture file={block.file} alt={block.alt} />
          </div>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
        return <p key={index}>{block.text}</p>
      })}
      <p className="pa-article-end"><span className="sr-only">End of article</span></p>
    </div>
  </article>
  {moreArticles.length > 0 && <section className="pa-section pa-soft" aria-labelledby="pa-more-articles">
    <div className="pa-wrap">
      <Heading title="More articles" id="pa-more-articles" />
      <ArticleCards entries={moreArticles} />
    </div>
  </section>}
  </>
}
