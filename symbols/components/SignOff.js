export const SignOff = {
  margin: '4rem 0 0 0',
  padding: '3rem 0 0 0',
  borderTop: '1px solid',
  borderColor: 'gray100',
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem',

  AvatarImg: {
    tag: 'img',
    attr: {
      src: (el, s) => s.author?.image,
      alt: (el, s) => s.author?.name
    },
    width: '4rem',
    height: '4rem',
    round: '100%',
    objectFit: 'cover',
    border: '1px solid',
    borderColor: 'gray100',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
  },

  Info: {
    Name: {
      tag: 'p',
      color: 'slate900',
      fontWeight: '700',
      fontSize: '1.125rem',
      lineHeight: '1.25',
      margin: '0',
      text: (el, s) => `${s.author?.name || 'Author Name'},`
    },
    Title: {
      tag: 'p',
      color: 'slate500',
      fontWeight: '500',
      fontSize: '1rem',
      lineHeight: '1.5rem',
      margin: '0',
      text: (el, s) => `${s.author?.title || 'Software Professional'}`
    },
    LinkedIn: {
      extends: 'Link',
      href: (el, s) => s.author?.linkedin || '#',
      target: '_blank',
      rel: 'noopener noreferrer',
      color: 'indigo600',
      fontSize: '0.875rem',
      lineHeight: '1.25rem',
      fontWeight: '600',
      transition: 'color 0.2s',
      margin: '0.5rem 0 0 0',
      display: 'inline-block',
      textDecoration: 'none',
      ':hover': { color: 'indigo700' },
      text: 'LinkedIn Profile'
    }
  }
};