import entry from './src/Main.vue';
import metaData from './meta.js';
import { TypeScriptSupportService } from './src/composable/';


export default {
  ...metaData,
  entry,
  metas: [TypeScriptSupportService]
}

export { TypeScriptSupportService }
