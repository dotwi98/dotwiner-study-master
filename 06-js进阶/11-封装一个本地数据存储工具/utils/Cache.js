/* 
我们将本地存储的api进行封装，可以让我们更方便的去使用
sessionStorage     getItme   set...    remove...   clear
localStorage      getItme   set...    remove...   clear
*/
// 使用ES6新语法写
function Cache(flag) {
    this.storage = flag ? localStorage : sessionStorage
}

Cache.prototype.setItem = function (key, value) {
    if (value) {
        this.storage.setItem(key, JSON.stringify(value))
    }
}

Cache.prototype.getItem = function (key) {
    let value = this.storage.getItem(key)
    if (value) {
        return JSON.parse(value)
    }
    return null
}

Cache.prototype.removeItem = function (key) {
    this.storage.removeItem(key)
}

Cache.prototype.clear = function () {
    this.storage.clear()
}


let $ = new Cache()
let _$ = new Cache(true)