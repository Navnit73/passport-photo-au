/**
 * PM2 process for ausipix.com. The deploy workflow runs `pm2 startOrReload` on this file,
 * so the first deploy creates the process and later deploys reload it on the same port.
 */
module.exports = {
  apps: [
    {
      name: "ausipix",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3007",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
        PORT: "3007",
      },
      max_memory_restart: "700M",
    },
  ],
};
