import { createRoot } from 'react-dom/client';
import {
  qiankunWindow,
  renderWithQiankun,
} from 'vite-plugin-qiankun/dist/helper';
import App from './App.tsx';
import './index.css';

let root: any = null;

function render(props: any = {}) {
  const { container } = props;

  // 确定容器元素
  const containerElement = container
    ? container.querySelector('#root') || container
    : document.getElementById('root');

  if (!containerElement) {
    console.error('找不到容器元素');
    return;
  }

  root = createRoot(containerElement);
  root.render(<App />);
}

// 判断是否在 qiankun 环境中
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  // 独立运行
  render();
}

// 导出 qiankun 生命周期
export async function bootstrap() {
  console.log('React 微应用启动');
}

export async function mount(props: any) {
  console.log('React 微应用挂载', props);
  render(props);
}

export async function unmount() {
  console.log('React 微应用卸载');
  if (root) {
    root.unmount();
    root = null;
  }
}

// 使用 renderWithQiankun 包装
renderWithQiankun({
  mount,
  bootstrap,
  unmount,
});
