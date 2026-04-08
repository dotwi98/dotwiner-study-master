let name = 'xq'

// 对于主动的代码 会重复执行 对于声明类只会在第一次导入时执行
// console.log(123);

// 导出的代码不能写在异步中
setTimeout(()=>{
    exports.address = 'bj'
})
exports.name = name