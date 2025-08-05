<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

defineProps<{ msg: string }>();

const count = ref(0);
const mountTime = ref('');
const isQiankunEnv = ref(false);

onMounted(() => {
  mountTime.value = new Date().toLocaleTimeString();
  isQiankunEnv.value = !!(window as any).__POWERED_BY_QIANKUN__;
  console.log('Vue HelloWorld 组件已挂载', {
    mountTime: mountTime.value,
    isQiankunEnv: isQiankunEnv.value,
  });
});

onUnmounted(() => {
  console.log('Vue HelloWorld 组件已卸载');
});

const resetCount = () => {
  count.value = 0;
};
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <div
      style="
        margin-bottom: 16px;
        padding: 12px;
        background: #f0f9ff;
        border-radius: 6px;
      "
    >
      <p><strong>🕒 挂载时间:</strong> {{ mountTime }}</p>
      <p>
        <strong>🌐 运行环境:</strong>
        {{ isQiankunEnv ? '微前端环境 (qiankun)' : '独立运行' }}
      </p>
    </div>

    <div style="margin-bottom: 16px">
      <button type="button" @click="count++">增加 ({{ count }})</button>
      <button type="button" @click="resetCount" style="margin-left: 8px">
        重置
      </button>
    </div>

    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
      >create-vue</a
    >, the official Vue + Vite starter
  </p>
  <p>
    Learn more about IDE Support for Vue in the
    <a
      href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
      target="_blank"
      >Vue Docs Scaling up Guide</a
    >.
  </p>
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
