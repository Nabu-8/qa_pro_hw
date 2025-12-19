console.log('number' + 3 + 3);
// '+' зі стрінгою виконує конкатенацію, тому 3 і 3 перетворюються на рядки
// 'number33'

console.log(null + 3);
//  при числовій операції null приводиться до 0
// 3

console.log(5 && "qwerty");
// оператор && повертає останній truthy операнд
// "qwerty"

console.log(+'40' + +'2' + "hillel");
// + перетворює рядки в числа 40 + 2 = 42 далі конкатенація зі стрінгою
// "42hillel"

console.log('10' - 5 === 6);
// - приводить '10' до числа, 10 - 5 = 5, потім виконує 5 === 6
// false

console.log(true + false);
// буде додавання 1 та 0 бо +
// 1

console.log('4px' - 3);
// '4px' не може бути приведене до числа не вийде) тому NaN
// NaN

console.log('4' - 3);
// '4' приводиться до числа 4 та відніме 3
// 1

console.log('6' + 3 ** 0);
// 3 ** 0  буде першою дією бо це ступінь а потім це додасть через конкатенацію до '6'
// '61'

console.log(12 / '6');
// візьме 12 та поділе на '6' яке візьме як число 6
// 2

console.log('10' + (5 === 6));
// (5 === 6) це false, тому воно візьме стрінгу '10' і докине до неї конкатенацією false
//'10false'

console.log(null == '');
// null == '' буде false, бо null не приводиться до рядка
// false

console.log(3 ** (9 / 3));
// перші скобки (9 / 3) це 3 потім возведе 3 у ступінь 3
// 27

console.log(!!'false' == !!'true');
// будь-який непорожній рядок це true, а !! це подвійне заперечення
// true

console.log(0 || '0' && 1);
// робимо && виведе 1 бо це останнє true в потім виконає 0 || 1 і це 1 бо це перше true
// 1

console.log((+null == false) < 1);
// +null це 0,  0 == false це true, true < 1 це 1 < 1 що неправда
// false

console.log(false && true || true);
// false && true це false, false || true це true бо поверне перший truthy операнд
// true

console.log(false && (false || true));
// (false || true) true бо поверне перше істинне, false && true це false бо поверне перше ложне
// false

console.log((+null == false) < 1 ** 5);
// (+null == false) це true, 1 ** 5 це 1, true < 1 це false
// false