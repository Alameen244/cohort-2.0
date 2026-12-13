let obj = {
    name: 'karan',
}

function hi(a, b, c) {
    console.log(this , a , b , c);
}

hi.call(obj ,11 , 12 , 'dg');

hi.apply(obj,[1,51,25])

const t = hi.bind(obj , 4 , 10 , 25)
t()
hi()
