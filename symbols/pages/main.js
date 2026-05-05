export const main = {
  extends: 'PageLayout',

  InnerContainer: {
    Navbar: {},
    PageMain: {
      tag: 'main',
      Content: {
        '--max-w': '72rem',
        maxWidth: '--max-w',
        margin: '0 auto',
        padding: '0 1rem',
        '@tablet': { padding: '0 1.5rem' },
        '@desktop': { padding: '0 2rem' },

        HeroSection: {
          tag: 'section',
          padding: '5rem 0',
          margin: '0 0 3rem 0',
          borderBottom: '1px solid',
          borderColor: 'gray100',
          display: 'flex',
          flexDirection: 'column',

          Title: {
            tag: 'h1',
            fontSize: '3rem',
            '@tablet': { fontSize: '3.75rem', lineHeight: '1' },
            fontWeight: '800',
            color: 'slate900',
            letterSpacing: 'tight',
            lineHeight: '1',
            margin: '0 0 1.5rem 0',
            text: 'Technical Blog & Insights'
          },
          Subtitle: {
            tag: 'p',
            fontSize: '1.25rem',
            color: 'slate600',
            maxWidth: '48rem',
            margin: '0',
            lineHeight: '1.625',
            text: 'Discussing software development, software quality assurance, and the journey of learning and growing in a professional tech career. Exploring modern patterns, testing philosophies, and the art of engineering.'
          }
        },

        RecentPostsSection: {
          tag: 'section',
          margin: '0 0 5rem 0',

          Header: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            margin: '0 0 2.5rem 0',
            Title: { tag: 'h2', fontSize: '1.875rem', lineHeight: '2.25rem', fontWeight: '700', color: 'slate900', text: 'Recent Posts' }
          },

          Grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
            '@tablet': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
            style: { gap: '2rem' },
            Card1: { extends: 'BlogCard', state: (el) => el.parent.state?.root?.posts?.[0], show: (el) => !!el.parent.state?.root?.posts?.[0] },
            Card2: { extends: 'BlogCard', state: (el) => el.parent.state?.root?.posts?.[1], show: (el) => !!el.parent.state?.root?.posts?.[1] },
            Card3: { extends: 'BlogCard', state: (el) => el.parent.state?.root?.posts?.[2], show: (el) => !!el.parent.state?.root?.posts?.[2] },
            Card4: { extends: 'BlogCard', state: (el) => el.parent.state?.root?.posts?.[3], show: (el) => !!el.parent.state?.root?.posts?.[3] }
          },

          ViewAllWrapper: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '4rem 0 0 0',

            ViewAllButton: {
              extends: 'Link',
              href: '/posts',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.75rem 2rem',
              background: 'white',
              border: '1px solid',
              borderColor: 'gray200',
              round: '100%',
              color: 'slate900',
              fontWeight: '600',
              boxShadow: 'sm',
              transition: 'all 0.3s',
              cursor: 'pointer',
              gap: '0.5rem',
              textDecoration: 'none',

              ':hover': {
                borderColor: 'indigo100',
                boxShadow: 'md',
                '& .arrow': { transform: 'translateX(0.25rem)' }
              },

              Text: { tag: 'span', text: 'View all posts' },
              Arrow: { tag: 'span', class: 'arrow', color: 'slate400', transition: 'transform 0.3s', text: '›' }
            }
          }
        }
      }
    }
  }
};