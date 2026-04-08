let b = (function () {
    let a = 123
    let b = 456

    function gn() {
        console.log('6666');
    }
    return{
        a,b,gn
    }
}())