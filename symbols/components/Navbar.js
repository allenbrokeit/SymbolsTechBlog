export const Navbar = {
  tag: 'nav',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1.5rem 0',
  margin: '0 0 3rem 0',
  borderBottom: '1px solid',
  borderColor: 'gray100',

  Logo: {
    extends: 'Link',
    href: '/',
    text: 'TechBlog',
    fontSize: '1.5rem',
    lineHeight: '2rem',
    fontWeight: '700',
    color: 'slate900',
    letterSpacing: 'tight',
    textDecoration: 'none'
  },

  NavLinks: {
    display: 'flex',
    gap: '2.5rem',
    HomeLink: {
      extends: 'Link',
      href: '/',
      text: 'Home',
      fontSize: '0.875rem',
      lineHeight: '1.25rem',
      fontWeight: '500',
      color: 'slate600',
      transition: 'color 0.2s',
      textDecoration: 'none',
      ':hover': { color: 'indigo600' }
    },
    PostsLink: {
      extends: 'Link',
      href: '/posts',
      text: 'All Posts',
      fontSize: '0.875rem',
      lineHeight: '1.25rem',
      fontWeight: '500',
      color: 'slate600',
      transition: 'color 0.2s',
      textDecoration: 'none',
      ':hover': { color: 'indigo600' }
    }
  }
};