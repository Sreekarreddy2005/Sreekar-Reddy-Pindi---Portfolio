/** Static export: the built site is plain files in /out and can be hosted anywhere. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};
export default nextConfig;
