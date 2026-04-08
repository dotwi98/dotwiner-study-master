const age = 26

function fn() {
    console.log(age + '岁');
}

function date1() {
    return new Date()
}


// 在源码中有这样一行代码 让exports指向了module.exports 两个有同一个地址
exports = module.exports
exports.age = age
exports.fn = fn
exports.date1 = date1


// 不行 当你改变了exports指向时里面的内容就不会导出了
// 因为真正实现导出的对象是 module.exports
// exports = {
//     age,
//     fn,
//     date1
// }