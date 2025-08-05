import { useTypescript } from '@opentiny/tiny-engine-meta-register';


const { supportState } = useTypescript();


function isObject(target) {
  return Object.prototype.toString.call(target) === '[object Object]'
}

// 判断 options 文件中是否包含 js 文件
function replaceJsWithTs(obj) {
  if (!isObject(obj)) return obj
  const res = Array.isArray(obj) ? [] : {}
  for (const [key, value] of Object.entries(obj)) {
    if (
      typeof value === 'string' &&
      (key === 'fileName' || key === 'FileName' || key.endsWith('FileName')) &&
      (value.endsWith('.js') || value.endsWith('.ts'))
    ) {
      res[key] = value.replace(/\.js$/, '.ts')
    } else if (isObject(value)) {
      res[key] = replaceJsWithTs(value)
    } else {
      res[key] = value
    }
  }
  return res
}

export const mergeOptions = (originOptions, newOptions) => {
  if (!isObject(originOptions) || !isObject(newOptions)) {
    return originOptions
  }

  let o = originOptions
  let n = newOptions
  if (supportState.isOn) {
    o = replaceJsWithTs(originOptions)
    n = replaceJsWithTs(newOptions)
  }

  const res = {}

  for (const [key, value] of Object.entries(o)) {
    if (!Object.prototype.hasOwnProperty.call(n, key)) {
      res[key] = value
    }
    if (isObject(value) && isObject(n[key])) {
      res[key] = mergeOptions(value, n[key])
    }
  }

  for (const [key, value] of Object.entries(n)) {
    if (!Object.prototype.hasOwnProperty.call(res, key)) {
      res[key] = value
    }
  }

  return res
}
