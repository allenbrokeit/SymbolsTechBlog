export const PageLayout = {
  minHeight: '100vh',
  background: 'white',
  display: 'flex',
  flexDirection: 'column',
  fontFamily: 'sans',
  color: 'slate900',
  '::selection': {
    background: 'indigo100',
    color: 'indigo900'
  },

  InnerContainer: {
    flexGrow: '1',
    width: '100%',
    '--max-w': '80rem',
    maxWidth: '--max-w',
    margin: '0 auto',
    padding: '0 1rem',
    '@tablet': { padding: '0 1.5rem' },
    '@desktop': { padding: '0 2rem' },

    Navbar: { extends: 'Navbar' },

    PageMain: {
      tag: 'main',
    }
  },

  FooterContainer: {
    width: '100%',
    '--max-w': '80rem',
    maxWidth: '--max-w',
    margin: '0 auto',
    padding: '0 1rem',
    '@tablet': { padding: '0 1.5rem' },
    '@desktop': { padding: '0 2rem' },

    Footer: { extends: 'Footer' }
  }
};