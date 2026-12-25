const obj = { a: 1, b: 2 };
console.log(obj);

const obj2 = obj;
obj.a = 100;
console.log(obj2.a);

const obj3 = { ...obj };
obj.a = 5;
console.log(obj3.a);