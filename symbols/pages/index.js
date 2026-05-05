import { main } from './main.js';
import { posts } from './posts.js';
import { article } from './article.js';

export default {
  '/': main,
  '/posts': posts,
  '/post': article
};