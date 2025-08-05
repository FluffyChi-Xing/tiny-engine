<template>
  <toolbar-base
    :content="!isSupportTs ? '开启TS' : '关闭TS'"
    :icon="options.icon.default || options.icon"
    :options="options"
    @click-api="supportTs"
  />
</template>

<script lang="ts">
  import { ref } from 'vue';
  import { useMessage, useTypescript } from '@opentiny/tiny-engine-meta-register'
  import { ToolbarBase } from '@opentiny/tiny-engine-common';

  const { publish } = useMessage();
  const { supportState } = useTypescript();

  export default {
    components: {
      ToolbarBase,
    },
    props: {
      options: {
        type: Object,
        default: () => ({}),
      }
    },

    setup(props) {
      const isSupportTs = ref(false);

      const supportTs = () => {
        isSupportTs.value = !isSupportTs.value;
        supportState.isOn = isSupportTs.value; // 将支持状态管理在 useTypescript 中
        // 发布 ts-support 事件，通知相关组件处理是否支持 ts
        if (isSupportTs.value) {
          // 发布 ts-on 事件
          publish({ topic: 'ts-on' });
        } else {
          // 发布 ts-off 事件
          publish({ topic: 'ts-off' });
        }
      };

      return {
        supportTs,
        isSupportTs,
      };
    },
  }
</script>

<style scoped>

</style>
