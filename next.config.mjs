/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the file-tracing root to this project so a lockfile in a parent
  // directory can't make the build trace the wrong workspace.
  outputFileTracingRoot: import.meta.dirname,
  // Serve the storefront (dynastywebproducts project) at dynastyweb.co/products.
  // Unlinked on purpose — direct link only.
  async rewrites() {
    return [
      {
        source: '/products',
        destination: 'https://dynastywebproducts.vercel.app/products',
      },
      {
        source: '/products/:path*',
        destination: 'https://dynastywebproducts.vercel.app/products/:path*',
      },
      // Client clip upload page (dynasty-drop project) at dynastyweb.co/contentsystem.
      // Client links are /contentsystem/u/<slug>; nothing links to it from the site.
      {
        source: '/contentsystem',
        destination: 'https://dynasty-drop.vercel.app/contentsystem',
      },
      {
        source: '/contentsystem/:path*',
        destination: 'https://dynasty-drop.vercel.app/contentsystem/:path*',
      },
    ];
  },
};

export default nextConfig;
