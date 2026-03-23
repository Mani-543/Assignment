
//prepare the biryani

function register() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("register");
            resolve();
        }, 1000);
    })

}


function login() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("login");
            resolve();
        }, 1000);
    })
}

function addProductToCart() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("add product to cart");
            resolve();
        }, 1000);
    })
}

function checkOut() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("checkout");
            resolve();
        }, 1000);
    })
}

function payment() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("payment done");
            resolve();
        }, 1000);
    })
}
function mailTrigger() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("mail triggered");
            resolve();
        }, 1000);
    })
}

// register(function () {
//     login(function () {
//         addProductToCart(function () {
//             checkOut(function () {
//                 payment(function () {
//                     mailTrigger(function () {
//                         console.log("done")
//                     })
//                 })
//             })
//         })
//     })
// })

// register()
//     .then(() => login())
//     .then(() => addProductToCart())
//     .then(() => checkOut())
//     .then(() => payment())
//     .then(() => mailTrigger())
//     .then(() => {
//         console.log("DONE")
//     })
//     .catch((error) => {
//         console.log(error);
//     })

async function Website(){
    try{
        await register();
        await login();
        await addProductToCart();
        await checkOut();
        await payment();
        await mailTrigger();
        
    }catch(error){
        console.log(error)
    }
}
Website();