export const Link = {
  tag: 'a',
  props: {},
  attr: {
    href: (el, s) => {
      let href = el.props.href || el.href;
      if (typeof href === 'function') href = href(el, s);
      return href || '#';
    }
  },
  onClick: (e, el, s) => {
    let href = el.props.href || el.href;
    if (typeof href === 'function') href = href(el, s);
    
    if (!href || href.startsWith('http')) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    const root = el.getRoot();
    const router = el.context.utils?.router || el.context.methods?.router || (root && root.call && root.call('router'));
    
    if (typeof router === 'function') {
      console.log('Navigating via router:', href);
      router(href, root, root.state, {});
    } else {
      console.log('Navigating via window.history fallback:', href);
      window.history.pushState(null, null, href);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  }
};