/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    transpilePackages: ["next-mdx-remote"],
    optimizeFonts: false,
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**",
            },
        ],
    },
};

export default nextConfig;
