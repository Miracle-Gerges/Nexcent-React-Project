import { ArrowUpRight } from 'lucide-react'

const posts = [
  { category: 'COMMUNITY', title: 'How to build a community people love being part of', color: 'blog-peach', date: '5 min read', mark: '01' },
  { category: 'INSIGHTS', title: 'The little moments that create lasting connections', color: 'blog-sage', date: '4 min read', mark: '02' },
  { category: 'GROWTH', title: 'A thoughtful guide to growing your membership', color: 'blog-pink', date: '6 min read', mark: '03' }
]

export default function Blog() {
  return (
    <section className="blog section" id="blog">
      <div className="container">
        <div className="section-heading centered">
          <span className="eyebrow">THE NEXCENT JOURNAL</span>
          <h2>Read our <span>latest insights</span></h2>
          <p>Ideas and inspiration to help your community flourish.</p>
        </div>
        <div className="blog-grid">
          {posts.map(post => (
            <article className="blog-card" key={post.mark}>
              <div className={`blog-art ${post.color}`}><span className="blog-number">{post.mark}</span><div className="blog-art-circle"></div><div className="blog-art-leaf">✳</div></div>
              <div className="blog-card-body"><span className="blog-category">{post.category} · {post.date}</span><h3>{post.title}</h3><a href="#footer">Read article <ArrowUpRight size={16}/></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
