import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // 在 AI Studio 中可通过 DISABLE_HMR 环境变量关闭热更新。
      // 一般不建议修改：关闭监听可减少智能体编辑时页面闪烁。
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
