export const article = {
  extends: 'PageLayout',

  state: {
    activePost: {}
  },

  onInit: (el) => {
    const id = window.location.pathname.split('/post/')[1];
    const post = el.state?.root?.posts?.find(p => p.id === id);
    if (post) el.state?.update({ activePost: post });
  },

  onUpdate: (el) => {
    const id = window.location.pathname.split('/post/')[1];
    if (id && el.state?.activePost?.id !== id) {
      const post = el.state?.root?.posts?.find(p => p.id === id);
      if (post) el.state?.update({ activePost: post }, { preventFetch: true });
    }
  },

  InnerContainer: {
    Navbar: {},
    PageMain: {
      tag: 'main',
      Content: {
        '--max-w': '48rem',
        maxWidth: '--max-w',
        margin: '0 auto',
        padding: '4rem 1rem',
        '@tablet': { padding: '4rem 1.5rem' },
        '@desktop': { padding: '4rem 2rem' },

        ArticleContent: {
          tag: 'article',
          show: (el, s) => s.activePost?.id,

          Header: {
            tag: 'header',
            margin: '0 0 3rem 0',

            Meta: {
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem', lineHeight: '1.25rem',
              fontWeight: '600',
              color: 'indigo600',
              margin: '0 0 1rem 0',
              textTransform: 'uppercase',
              letterSpacing: 'wide',

              Date: { tag: 'span', text: (el, s) => s.activePost?.date || '' },
              Dot: { tag: 'span', text: '•', color: 'slate300' },
              ReadTime: { tag: 'span', text: (el, s) => s.activePost?.readTime ? s.activePost.readTime + ' read' : '' }
            },

            Title: {
              tag: 'h1',
              fontSize: '2.25rem',
              '@tablet': { fontSize: '3rem', lineHeight: '1' },
              fontWeight: '800',
              color: 'slate900',
              letterSpacing: 'tight',
              lineHeight: '1.25',
              margin: '0 0 2rem 0',
              text: (el, s) => s.activePost?.title || ''
            }
          },

          Body: {
            html: (el, s) => s.activePost?.content || '',
            color: 'slate700',
            fontSize: '1.125rem',
            lineHeight: '1.625',
            
            // Prose-like styling for markdown content
            '& p': { margin: '0 0 1.5rem 0' },
            '& h2': { fontSize: '1.5rem', lineHeight: '2rem', fontWeight: '700', color: 'slate900', margin: '2.5rem 0 1rem 0' },
            '& h3': { fontSize: '1.25rem', lineHeight: '1.75rem', fontWeight: '700', color: 'slate900', margin: '2rem 0 1rem 0' },
            '& a': { color: 'indigo600', textDecoration: 'underline', ':hover': { color: 'indigo700' } },
            '& ul': { paddingLeft: '1.5rem', margin: '0 0 1.5rem 0', listStyleType: 'disc' },
            '& ol': { paddingLeft: '1.5rem', margin: '0 0 1.5rem 0', listStyleType: 'decimal' },
            '& li': { margin: '0 0 0.5rem 0' },
            '& blockquote': { borderLeft: '4px solid', borderColor: 'gray200', paddingLeft: '1rem', color: 'slate500', fontStyle: 'italic', margin: '0 0 1.5rem 0' },
            '& pre': { background: 'slate900', color: 'slate50', padding: '1rem', round: '0.375rem', overflowX: 'auto', margin: '0 0 1.5rem 0', fontSize: '0.875rem', lineHeight: '1.25rem' },
            '& code': { background: 'gray100', color: 'slate900', padding: '0.25rem', round: '0.125rem', fontSize: '0.875rem', lineHeight: '1.25rem', fontFamily: 'monospace' }
          },

          AuthorSignOff: {
            extends: 'SignOff',
            state: (el) => ({ author: el.parent.state?.activePost?.author })
          }
        },

        NotFound: {
          show: (el, s) => !s.activePost?.id,
          text: 'Post not found.',
          textAlign: 'center',
          color: 'slate500',
          padding: '3rem 0'
        }
      }
    }
  }
};