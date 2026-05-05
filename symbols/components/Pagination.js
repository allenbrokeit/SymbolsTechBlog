export const Pagination = {
  tag: 'nav',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  padding: '2rem 0',
  show: (el, s) => s.totalPages > 1,

  PrevButton: {
    tag: 'button',
    padding: '0.5rem',
    round: '0.5rem',
    color: 'slate600',
    transition: 'all 0.2s',
    cursor: 'pointer',
    attr: { 'aria-label': 'Previous page' },
    ':hover': { background: 'slate100' },
    onClick: (e, el, s) => {
      const prevPage = s.currentPage === 1 ? s.totalPages : s.currentPage - 1;
      el.call('handlePageChange', prevPage);
    },
    Icon: { extends: 'Icon', icon: 'chevronLeft', boxSize: '20px' }
  },

  PageNumbers: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    childExtends: 'PageButton',
    childrenAs: 'state',
    children: (el, s) => {
      const pages = [];
      const { currentPage, totalPages } = s;
      if (!totalPages) return [];
      for (let i = -1; i <= 2; i++) {
        let pageNum = currentPage + i;
        if (pageNum < 1) pageNum = totalPages + pageNum;
        else if (pageNum > totalPages) pageNum = pageNum - totalPages;
        pages.push({ pageNum });
      }
      return pages;
    }
  },

  NextButton: {
    tag: 'button',
    padding: '0.5rem',
    round: '0.5rem',
    color: 'slate600',
    transition: 'all 0.2s',
    cursor: 'pointer',
    attr: { 'aria-label': 'Next page' },
    ':hover': { background: 'slate100' },
    onClick: (e, el, s) => {
      const nextPage = s.currentPage === s.totalPages ? 1 : s.currentPage + 1;
      el.call('handlePageChange', nextPage);
    },
    Icon: { extends: 'Icon', icon: 'chevronRight', boxSize: '20px' }
  }
};

export const PageButton = {
  tag: 'button',
  width: '2.5rem',
  height: '2.5rem',
  round: '0.5rem',
  fontSize: '0.875rem', lineHeight: '1.25rem',
  fontWeight: '600',
  transition: 'all 0.2s',
  cursor: 'pointer',
  
  text: (el, s) => s.pageNum,
  
  background: (el, s) => s.currentPage === s.pageNum ? 'indigo600' : 'transparent',
  color: (el, s) => s.currentPage === s.pageNum ? 'white' : 'slate600',
  boxShadow: (el, s) => s.currentPage === s.pageNum ? 'sm' : 'none',
  
  ':hover': {
    background: (el, s) => s.currentPage === s.pageNum ? 'indigo600' : 'slate100'
  },
  
  onClick: (e, el, s) => el.call('handlePageChange', s.pageNum)
};