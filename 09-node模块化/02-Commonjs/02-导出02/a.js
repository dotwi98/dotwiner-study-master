const age = 26

function fn() {
    console.log(age + '岁');
}

function date1() {
    return new Date()
}


module.exports = {
    age,
    fn,
    date1
}