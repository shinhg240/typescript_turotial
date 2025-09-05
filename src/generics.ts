function merge<T1, T2>(a: T1, b: T2) {
    return {
        ...a,
        ...b
    }
}

const merged = merge({ foo: 1 }, { bar: 2 });

// 


function wrap<T>(param: T) {
    return {
        param
    }
}

const wrapped = wrap('aaa');

console.log(typeof(wrapped.param));


// 

// interface Items<T> {
//     list: T[];
// }

type Items<T> = {
    list: T[],
}

const items: Items<string> = {
    list: ['테스트'],
}

items.list.push('테스트2');