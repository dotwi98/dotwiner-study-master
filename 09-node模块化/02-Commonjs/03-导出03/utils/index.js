
// commonjs 给导入得到属性起别名 使用冒号
// 起了别名只能用别名
let { fn: sub } = require('./sub.js')
let { fn: sum } = require('./sum.js')

module.exports = {
    sub,
    sum
}