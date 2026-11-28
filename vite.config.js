import { resolve } from 'path';
import { defineConfig } from 'vite';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'olympicexportss';
const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.GITHUB_PAGES);
const base = isProd ? `/${repoName}/` : '/';

function ghPagesPublicPathsPlugin() {
  return {
    name: 'gh-pages-public-paths',
    transformIndexHtml(html) {
      if (!isProd) return html;
      return html
        .replace(/(src|href|data-img)="\/(images\/|olympic-exports-catalogue\.pdf|favicon|apple-touch-icon|android-chrome|site\.webmanifest)/g, `$1="${base}$2`);
    }
  };
}

export default defineConfig({
  base,
  plugins: [ghPagesPublicPathsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        products: resolve(__dirname, 'products.html'),
        contactUs: resolve(__dirname, 'contact-us.html'),
        notFound: resolve(__dirname, '404.html')
      }
    }
  }
});
