
// 导入时只需要调用require函数 传递实参是要导入模块的相对地址
// 返回值就是导出时的exports对象  这个对象在栈中真正的名字module.exports
// 真正实现导出的对象是module.exports

let { a } = require('./a.js')
let obj = require('./b.js')
// let {age,fn,date1} = require('./utils.js')

let obj1 = require('./utils.js')
// console.log(a);
// console.log(obj);
console.log(obj1);
// obj1.fn()

/* 
当我们导入一个模块时，这个模块中的代码会运行一次 下一次就不会再运行了
*/