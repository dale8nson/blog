import type { NextConfig } from 'next'
const path = require('path');

const nextConfig: NextConfig = {
  webpack: (
    config: any,
    { isServer } : {isServer: boolean}
  ) => {
        config.experiments = {
      ...config.experiments,
      // futureDefaults: true,
      asyncWebAssembly: true,
    }

    config.output = {
      wasmLoading: 'async-node',
    }

    // config.module.rules.push({
    //   test:  /\.wasm$/,
    //   exclude: [
    //     path.join(__dirname, "public")
    //   ]
    // })
    // config.module.rules.push({
    //   test: /\.wasm$/,
    //   // type: 'webassembly/async',
    //   exclude: [
    //     path.join(__dirname, "/public/"),
    //     path.join(__dirname, "lib/")
    //   ]
    // })

    return config
  }
  ,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
        port: '',
        pathname: '/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
