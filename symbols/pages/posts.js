export const posts = {
  extends: 'PageLayout',
  
  onInit: (el) => {
    if (!el.state?.root?.currentPage) {
      el.state?.root?.update({ currentPage: 1 }, { preventFetch: true });
    }
  },

  handlePageChange: function (pageNum) {
    this.state?.root?.update({ currentPage: pageNum }, { preventFetch: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  InnerContainer: {
    Navbar: {},
    PageMain: {
      tag: 'main',
      Content: {
        '--max-w': '72rem',
        maxWidth: '--max-w',
        margin: '0 auto',
        padding: '3rem 1rem',
        '@tablet': { padding: '3rem 1.5rem' },
        '@desktop': { padding: '3rem 2rem' },
        
        Header: {
          display: 'flex',
          flexDirection: 'column',
          '@tablet': { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
          margin: '0 0 3rem 0',
          
          Title: {
            tag: 'h1',
            fontSize: '2.25rem',
            lineHeight: '2.5rem',
            fontWeight: '800',
            color: 'slate900',
            letterSpacing: 'tight',
            text: 'All Posts'
          },

          TopPagination: {
            extends: 'Pagination',
            padding: '0',
            state: (el) => {
              const totalPages = Math.ceil((el.state?.root?.posts?.length || 0) / 20) || 1;
              return {
                currentPage: el.state?.root?.currentPage || 1,
                totalPages
              };
            }
          }
        },
        
        Grid: {
          display: 'grid',
          gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
          '@tablet': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
          style: { gap: '2rem' },
          margin: '0 0 4rem 0',
          children: (el) => {
            const posts = el.state?.root?.posts || [];
            const currentPage = el.state?.root?.currentPage || 1;
            const start = (currentPage - 1) * 20;
            return posts.slice(start, start + 20).map(post => ({ extends: 'BlogCard', state: post }));
          }
        },
        
        FooterPaginationWrapper: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderTop: '1px solid',
          borderColor: 'gray100',
          padding: '2rem 0 0 0',
          show: (el) => {
            const totalPages = Math.ceil((el.state?.root?.posts?.length || 0) / 20) || 1;
            return totalPages > 1;
          },
          BottomPagination: {
            extends: 'Pagination',
            state: (el) => {
              const totalPages = Math.ceil((el.state?.root?.posts?.length || 0) / 20) || 1;
              return {
                currentPage: el.state?.root?.currentPage || 1,
                totalPages
              };
            }
          }
        }
      }
    }
  }
};