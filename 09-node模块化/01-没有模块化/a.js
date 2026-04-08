let a = (function () {
    let a = 222
    let b = 333

    function gn() {
        console.log('789');
    }
    return {
        a, b, gn
    }
}())