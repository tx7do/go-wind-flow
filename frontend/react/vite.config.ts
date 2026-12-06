import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'GoWindFlowDesignerReact',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      // react/jsx-runtime 必须外置：JSX 自动运行时跟随宿主 React 版本（React 19
      // 已把 __SECRET_INTERNALS_* 改名为 __CLIENT_INTERNALS_*，若把 React 18 的
      // jsx-runtime 内联进 dist，宿主升级 19 后模块初始化即抛
      // "Cannot read properties of undefined (reading 'ReactCurrentDispatcher')"）。
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime', '@go-wind/flow-designer-core', 'bpmn-js', 'bpmn-js/lib/Modeler', 'bpmn-js-properties-panel', '@bpmn-io/properties-panel'],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
