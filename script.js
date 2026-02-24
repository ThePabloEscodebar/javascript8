
/* Создание объекта */
const firstEmptyObject = {} /* 1 вид, предпочтительный */
const secondEmptyObject = new Object() /* 2 вид */

/* свойства объекта можно записывать в 1 строку */
const user = {
    login: 'imsuperhero', /* объекту задается набор значений, ключ: зачение */
    password: 'qwerty', /* имя свойства всегда строка, обязательно если имя свойства с пробелом
    или тире */
    'registration date': '01.01.2026',
    sayHi: () => console.log('Привет'), /* функция в объекте, называется методом */
}


/* Чтобы обратиться к свойству, обращаемся к имени объекта с добавлением ". + имя свойства" или
"имя объекта + ['password']"*/

console.log( user.login ) /* 1 способ */
console.log( user['registration date'] ) /* 2 способ, для обращения к имени с пробелом или тире */

user.sayHi() /* вызов метода объекта */



/* добавление объекту свойств */

const user1 = {}
user1[ 'is developer' ] = true
user1.age = 25
user1.name = 'Pavel'

console.log( user1 )

/* удаления свойств из объекта */

delete user1.name /* 1 способ */
delete user1['is developer'] /* 2 способ */

console.log( user1 )



const name = 'Pavel'
const age = 25

const user2 = { name, age }
    /* если имя свойства совпадает с ранее заданной переменной, js позволяет использовать  
     значения переменной объединяя их */

console.log( user2 )


const propName = prompt('Какой контент добавить на сайте?') /* 1 выпадающее окно  */
const propValue = prompt(`Ваш выбор ${propName}?`) /* 2 выпадающее окно с результатом первого + 
с записью второго */
const obj = {
    [propName]: propValue,  /* [] используются для вычисляемой строки, а не статической строки */
}

console.log(obj)


/* Проверка объекта на наличие свойства */

const user3 = {
    name: 'Pavel',
    age: 25
}

console.log ( 'isDeveloper' in user3 ) /* имя свойства + in + имя объекта */

/* Проверка через цикл */

const user4 = {
    name: 'Pavel',
    age: 25,
    isDeveloper: true,
}

for (const key in user4) { /* создаем переменную + in + имя объекта */
    console.log(user4[key]) /* такой вид записи для вывода данных без имен свойств в консоли */
}





const nums = {
    name: 'Pavel',
    '2': 'Vtoroy',
    1: 'Perviy',
    3: 'Tretiy',
    age: '25',
}

for (const num in nums) {
    console.log (nums[num]) /* числовые имена считываются и выводятся в js в первую очередь
    независимо от добавления ковычек, преобразуя строчные целочисленные значения в цифры */
}