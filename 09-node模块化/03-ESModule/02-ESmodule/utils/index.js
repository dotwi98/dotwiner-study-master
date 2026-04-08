// import {gn,num} from './a.js'
// import {fn,shu} from './b.js'

// // 方案一 ：先导入 再一起导出 导出的内容比较多可以写作一个类似对象的格式
// export {
//     gn,
//     num,
//     fn,
//     shu
// }

// 优化1
// 直接导出模块 来自于某个文件
// export { gn, num } from './a.js'
// export { fn, shu } from './b.js'

// 优化2
// 直接导出整个模块的全部内容
export * from './a.js'
export * from './b.js'