import useTypescript from './useTypescript.ts'

export const TypeScriptSupportService = {
  id: 'engine.service.typescript',
  type: 'MetaService',
  apis: useTypescript(),
};
