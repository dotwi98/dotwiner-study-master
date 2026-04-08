let x = true

// if(x){
//     // 导入语句只能写在整个js文件的最上面
//     // 写在一个模块的最前面
//     import {gn,num} from './a.js'
// }else {
//     import {fn,shu} from './b.js'
// }

// 确实有需求 可以使用动态加载模块 使用import这个函数
// import这个函数 返回值是一个promise对象 使用then进行处理即可
// 也可以使用await处理

// if (x) {
//     // console.log(import('./a.js'));
//     import('./a.js').then(res => {
//         console.log(res.gn());
//         console.log(res.num);
//     }).catch(err => {

//     })
// }


if (x) {
    // console.log(import('./a.js'));
    try {
        let res = await import('./a.js')
        console.log(res.num);
    } catch (err) {
        console.log(err);
    }

}