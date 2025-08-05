import {
  qiankunWindow,
  renderWithQiankun,
  type QiankunProps,
} from 'vite-plugin-qiankun/dist/helper';
import { createApp, type App as VueApp } from 'vue';
import { createRouter, createWebHistory, type Router } from 'vue-router';
import App from './App.vue';

let app: VueApp<Element> | null = null;
let router: Router | null = null;
let isMounted = false;

function render(props: QiankunProps = {}) {
  const { container } = props;

  // 如果应用已经存在，先卸载
  if (app && isMounted) {
    try {
      app.unmount();
    } catch (error) {
      console.warn('Vue app unmount error during render:', error);
    }
    app = null;
    isMounted = false;
  }

  router = createRouter({
    history: createWebHistory(
      qiankunWindow.__POWERED_BY_QIANKUN__ ? '/vue-app/' : '/',
    ),
    routes: [
      {
        path: '/',
        name: 'Home',
        component: App,
      },
    ],
  });

  app = createApp(App);
  app.use(router);

  const mountElement = container
    ? container.querySelector('#app')
    : document.querySelector('#app');
  if (mountElement) {
    try {
      app.mount(mountElement);
      isMounted = true;
      console.log('Vue app mounted successfully');
    } catch (error) {
      console.error('Vue app mount error:', error);
      app = null;
      isMounted = false;
    }
  } else {
    console.error('Vue app mount element not found');
  }
}

renderWithQiankun({
  mount(props) {
    console.log('Vue3 子应用挂载', props);
    render(props);
  },
  bootstrap() {
    console.log('Vue3 子应用启动');
  },
  unmount() {
    console.log('Vue3 子应用卸载');
    if (app && isMounted) {
      try {
        app.unmount();
        console.log('Vue app unmounted successfully');
      } catch (error) {
        console.warn('Vue app unmount error:', error);
      }
      app = null;
      isMounted = false;
    }
    router = null;
  },
});

// 独立运行时
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}
