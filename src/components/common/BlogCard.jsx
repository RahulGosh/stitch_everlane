import { Link } from 'react-router-dom'

export default function BlogCard({ post, featured = false }) {
  return (
    <Link to={`/blog/${post.slug}`} className={`group block ${featured ? 'md:flex gap-8 items-start' : ''}`}>
      {/* Image */}
      <div className={`overflow-hidden bg-surface-container mb-4 ${featured ? 'md:w-1/2 flex-shrink-0 mb-0' : 'aspect-[4/3]'}`}>
        <img
          src={post.image}
          alt={post.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)', ...(featured ? { aspectRatio: '4/3' } : {}) }}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className={featured ? 'md:py-4' : ''}>
        <div className="flex items-center gap-3 mb-3">
          <span className="font-label-caps text-label-caps uppercase text-secondary">{post.category}</span>
          <span className="text-outline">·</span>
          <span className="text-xs text-secondary">{post.date}</span>
        </div>
        <h3 className={`font-semibold mb-2 group-hover:underline underline-offset-2 transition-all ${featured ? 'font-headline-lg text-headline-lg' : 'text-base'}`}>
          {post.title}
        </h3>
        <p className="text-secondary text-body-md text-sm line-clamp-2">{post.excerpt}</p>
        <span className="inline-block mt-3 text-xs text-secondary">{post.readTime}</span>
      </div>
    </Link>
  )
}
