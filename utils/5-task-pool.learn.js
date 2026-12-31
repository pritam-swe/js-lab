const fetchUser = (id) => {
    return new Promise((resolve, reject) => {
        try {
            if (id > 1) return resolve("Chai");
            else return 1
        } catch (error) {
            reject('Coffee')
        }
    }) 
} //example

a = [1,2,3].map((id) => fetchUser(id));

b = [1,2,3].map((id) => () => fetchUser(id));   //Thunk


for (let task of b) {
    console.log(task())
}

console.log(a);
console.log(b);
// console.log("Calling the second thunk of b", b[1]()); //call only the second thunk



//thunk
const add5 = (n) => {return 5+n}
const thunk = () => add5(2)
console.log(thunk)  //func anonymous
console.log(thunk());   //we are not required to pass the arg again
