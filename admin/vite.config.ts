import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiToken = env.STRAPI_API_TOKEN;

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:1337',
          changeOrigin: true,
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyRequest, request) => {
              const isUserAuthRequest =
                request.url?.startsWith('/api/auth/') || request.url?.startsWith('/api/users/me');

              if (apiToken && !isUserAuthRequest) {
                proxyRequest.setHeader('Authorization', `Bearer ${apiToken}`);
              }
            });
          },
        },
        '/uploads': {
          target: 'http://localhost:1337',
          changeOrigin: true,
        },
      },
    },
  };
});
