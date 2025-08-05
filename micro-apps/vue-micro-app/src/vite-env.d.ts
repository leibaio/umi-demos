/// <reference types="vite/client" />

// 声明 qiankun 相关类型
declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean;
    __INJECTED_PUBLIC_PATH_BY_QIANKUN__?: string;
  }
}

// 声明 vite-plugin-qiankun 模块类型
declare module 'vite-plugin-qiankun/dist/helper' {
  export interface QiankunProps {
    container?: Element;
    [key: string]: any;
  }

  export interface QiankunLifeCycles {
    bootstrap?: () => void;
    mount?: (props: QiankunProps) => void;
    unmount?: (props?: QiankunProps) => void;
  }

  export function renderWithQiankun(lifeCycles: QiankunLifeCycles): void;

  export const qiankunWindow: Window & {
    __POWERED_BY_QIANKUN__?: boolean;
  };
}
