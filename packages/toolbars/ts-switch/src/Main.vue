<template>
  <toolbar-base
    :content="!isSupportTs ? '开启TS' : '关闭TS'"
    :icon="iconName"
    :options="options"
    @click-api="supportTs"
  />
</template>

<script lang="ts">
  import { ref } from 'vue';
  import { ToolbarBase } from '@opentiny/tiny-engine-common';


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
      const iconName = ref(props.options.icon.ts);

      const supportTs = () => {

      };

      return {
        supportTs,
        isSupportTs,
        iconName,
      };
    },
  }
</script>

<style scoped>

</style>
