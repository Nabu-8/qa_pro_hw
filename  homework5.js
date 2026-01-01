var services = {
"стрижка": "60 грн",
"гоління": "80 грн",
"Миття голови": "100 грн",

price() {
    let totalPrice = 0;
    for (let key in this) {
        if (typeof this[key] === 'string'){
                totalPrice += parseInt(this[key])
            }
    };
    return `Общая стоимость: ${totalPrice} грн`
},

minPrice() {
    let minPrice = Infinity;
    for (let key in this) {
        if (typeof this[key] === 'string' && parseInt(this[key]) < minPrice){
                minPrice = parseInt(this[key])
            }
    }
    return `Минимальная цена: ${minPrice} грн`;
},

maxPrice() {
    let maxPrice = 0;
    for (let key in this) {
        if (typeof this[key] === 'string' && parseInt(this[key]) > maxPrice){
                maxPrice = parseInt(this[key])
            }
    }
    return `Максимальная цена: ${maxPrice} грн`;
},
};


console.log(services.price());
console.log(services.minPrice());
console.log(services.maxPrice());

services['Розбити скло'] = "200 грн";

console.log(services.price());
console.log(services.minPrice());
console.log(services.maxPrice());