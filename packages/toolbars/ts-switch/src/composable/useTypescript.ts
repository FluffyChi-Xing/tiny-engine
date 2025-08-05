import { reactive } from 'vue'

const supportState = reactive({
  isOn: false, // 是否开启 TypeScript 支持
  meta: {}, // 其他附加信息
});


const toggleSupport = (value: boolean) => {
  supportState.isOn = value;
};



const setSupportMeta = (meta: Record<string, any>) => {
  supportState.meta = meta;
};


export default () => {
  return {
    setSupportMeta,
    toggleSupport,
    supportState,
  };
};
