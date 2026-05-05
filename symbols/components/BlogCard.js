export const BlogCard = {
  padding: '1.5rem',
  round: '1rem',
  border: '1px solid',
  borderColor: 'gray100',
  background: 'white',
  transition: 'all 0.3s ease',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
  
  ':hover': {
    borderColor: 'indigo100',
    background: 'slate50',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
    '& .card-title': { color: 'indigo600' },
    '& .card-link': { transform: 'translateX(0.25rem)' }
  },

  Meta: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.75rem',
    lineHeight: '1rem',
    fontWeight: '500',
    color: 'slate500',
    margin: '0 0 1rem 0',
    gap: '0.5rem',

    Time: { tag: 'time', attr: { dateTime: (el, s) => s.date }, text: (el, s) => s.date },
    Dot: { tag: 'span', color: 'gray300', text: '•' },
    ReadTime: { tag: 'span', text: (el, s) => `${s.readTime} read` }
  },

  Title: {
    tag: 'h3',
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'slate900',
    margin: '0 0 0.75rem 0',
    lineHeight: '1.375',
    transition: 'color 0.3s',
    class: 'card-title',

    Link: {
      extends: 'Link',
      href: (el, s) => `/post/${s.id}`,
      text: (el, s) => s.title,
      textDecoration: 'none',
      color: 'inherit'
    }
  },

  Excerpt: {
    tag: 'p',
    color: 'slate600',
    fontSize: '0.875rem',
    lineHeight: '1.625',
    margin: '0 0 1.5rem 0',
    flexGrow: '1',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    style: {
      WebkitLineClamp: '3',
      WebkitBoxOrient: 'vertical'
    },
    text: (el, s) => `${s.excerpt}...`
  },

  ReadMore: {
    extends: 'Link',
    href: (el, s) => `/post/${s.id}`,
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    fontWeight: '600',
    color: 'indigo600',
    display: 'inline-flex',
    alignItems: 'center',
    transition: 'transform 0.3s',
    textDecoration: 'none',
    class: 'card-link',

    ':hover': { color: 'indigo700' },

    Text: { text: 'Read more' },
    Arrow: { tag: 'span', margin: '0 0 0 0.25rem', text: '→' }
  }
};