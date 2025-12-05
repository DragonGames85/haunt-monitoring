/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    sassOptions: {
        includePaths: ['./src'],
    },
    output: 'standalone',
};

module.exports = nextConfig;
