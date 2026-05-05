export const Footer = {
  tag: 'footer',
  padding: '3rem 0',
  margin: '6rem 0 0 0',
  borderTop: '1px solid',
  borderColor: 'gray100',
  display: 'flex',
  flexDirection: 'column',
  '@tablet': { flexDirection: 'row' },
  alignItems: 'center',
  justifyContent: 'space-between',
  color: 'slate500',
  fontSize: '0.875rem', lineHeight: '1.25rem',

  P: {
    text: `© ${new Date().getFullYear()} G. Allen Johnson. All rights reserved.`
  },

  LinkWrapper: {
    margin: '1rem 0 0 0',
    '@tablet': { margin: '0' },

    LinkedIn: {
      extends: 'Link',
      href: 'https://www.linkedin.com/in/g-allen-johnson/',
      target: '_blank',
      rel: 'noopener noreferrer',
      transition: 'color 0.2s',
      ':hover': { color: 'indigo600' },
      text: 'LinkedIn Profile',
      textDecoration: 'none'
    }
  }
};