// Копіювання об'єктів (для консолі браузера)
const obj = { a: 1, b: 2 };
console.log(obj);

// Це копіює ПОСИЛАННЯ, а не сам об'єкт
const obj2 = obj;
obj.a = 100;
console.log(obj2.a); // 100 — змінилося й у obj2

// Справжня (поверхнева) копія об'єкта
const obj3 = { ...obj };            // або Object.assign({}, obj)
obj.a = 5;
console.log(obj3.a);                // 100 — obj3 не змінився