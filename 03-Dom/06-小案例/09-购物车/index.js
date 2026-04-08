function $(xzq) {
    return document.querySelector(xzq)
}

function $s(xzq) {
    return document.querySelectorAll(xzq)
}


let qx = $('.checkAll')
let total = $('.total')
let addUpTo = $('.addUpTo')
let head = $('.header')
let xz = $('.xz')


xz.onclick = function () {
    let div = document.createElement('div')
    div.classList.add('content')
    div.innerHTML = ` <div><input type="checkbox" name="" id="" class="check"></div>
    <div><img src="./a38f222e3f0c68481c850af562c49b2.jpg" alt="">笔记本</div>
    <div class="dj">5979元</div>
    <div>
        <div class="shuliang"><button class="sub">-</button><input type="number" class="num" value="1"><button
                class="add">+</button></div>
    </div>
    <div> <span class="xj">5979</span>元</div>
    <div class="del">×</div>`

    head.after(div)
    fn()
}




// ------------------------------------


function fn() {
    let checks = $s(".check")  //商品选择
    let djs = $s(".dj")   //商品单价
    let xj = $s(".xj")//商品小计
    let subs = $s('.sub')//商品减
    let nums = $s('.num')//商品数量
    let adds = $s('.add')//商品加
    let dels = $s('.del')//商品删除

    // 全选功能
    qx.onclick = function () {
        checks.forEach(function (item) {
            item.checked = qx.checked
        })
        heji()
    }


    subs.forEach(function (item, index) {
        item.onclick = function () {

            --nums[index].value
            if (nums[index].value < 1) {
                nums[index].value = 1
                alert('求求你买一个吧')
            }
   
            xj[index].textContent = parseInt(djs[index].textContent) * nums[index].value
            heji()
        }

        adds[index].onclick = function () {
            ++nums[index].value
            xj[index].textContent = parseInt(djs[index].textContent) * nums[index].value
            heji()
        }

        checks[index].onclick = function () {
            heji()
        }
    })



    function heji() {
        let total1 = 0   //用于累计总件数
        let money1 = 0   //用于累计总价钱
        let checknum = 0   //
        checks.forEach(function (item, index) {
            if (item.checked == true) {
                total1 += +nums[index].value
                money1 += +xj[index].textContent
                checknum++
            }

            if (checknum == checks.length) {
                qx.checked = true
            } else {
                qx.checked = false
            }
        })

        total.textContent = total1
        addUpTo.textContent = money1

    }

}

fn()




