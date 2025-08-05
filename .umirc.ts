import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: 'Qiankun 微前端主应用',
  },
  // 启用 qiankun 插件
  qiankun: {
    master: {
      // 注册微应用
      apps: [
        {
          name: 'react-micro-app', // 微应用名称
          entry: '//localhost:8001', // 微应用入口
          container: '#react-app-viewport', // 微应用挂载的容器
          activeRule: '/react-app', // 微应用激活规则
        },
        {
          name: 'vue-micro-app',
          entry: '//localhost:8002',
          container: '#vue-app-viewport',
          activeRule: '/vue-app',
          props: {
            routerBase: '/vue-app',
          },
        },
      ],
      // 沙箱配置
      sandbox: {
        strictStyleIsolation: true, // 启用严格样式隔离
        experimentalStyleIsolation: true,
        loose: false,
      },
      // 预加载配置
      prefetch: false, // 关闭预加载，避免加载问题
      // 单例模式配置
      singular: false, // 允许多个微应用同时存在
      // 生命周期钩子
      lifeCycles: {
        beforeLoad: (app: any) => {
          console.log('微应用加载前:', app.name);
        },
        beforeMount: (app: any) => {
          console.log('微应用挂载前:', app.name);
        },
        afterMount: (app: any) => {
          console.log('微应用挂载后:', app.name);
        },
        beforeUnmount: (app: any) => {
          console.log('微应用卸载前:', app.name);
        },
        afterUnmount: (app: any) => {
          console.log('微应用卸载后:', app.name);
        },
      },
    },
  },
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '首页',
      path: '/home',
      component: './Home',
    },
    {
      name: '权限演示',
      path: '/access',
      component: './Access',
    },
    {
      name: 'CRUD 示例',
      path: '/table',
      component: './Table',
    },
    {
      name: '微前端管理',
      path: '/micro-frontend',
      component: './MicroFrontend',
    },
    {
      name: 'React 微应用',
      path: '/react-app',
      microApp: 'react-micro-app',
    },
    {
      name: 'Vue 微应用',
      path: '/vue-app',
      microApp: 'vue-micro-app',
    },
  ],
  npmClient: 'pnpm',
});
