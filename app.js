// for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]); // array elementlari
    console.log(i); // array elementlarining indexlari


// for of - index muhim bolmaganda ishlatiladi
for (key of arr) {
    console.log(key, 'for of');
}

// Interatsiya - array elementlarini for loop yordamida ishlatish
// Iterable - for loop bilan ishlatsa bo'ladigan malumot

// for each - index muhim bolganda ishlatiladi
arr.forEach((el,) => {
    console.log(arr, 'for each');
})

// for in - objects