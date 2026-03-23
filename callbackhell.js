//prepare the biryani

function register(callback) {
    setTimeout(() => {
        console.log("register");
        callback();
    }, 1000);
}


function login(callback) {
    setTimeout(() => {
        console.log("login");
        callback();
    }, 1000);
}

function addProductToCart(callback) {
    setTimeout(() => {
        console.log("Add product to cart");
        callback();
    }, 1000);
}

function checkOut(callback) {
    setTimeout(() => {
        console.log("Checkout");
        callback();
    }, 1000);
}

function payment(callback) {
    setTimeout(() => {
        console.log("Payment done");
        callback();
    }, 1000);
}
function mailTrigger(callback) {
    setTimeout(() => {
        console.log("Mail triggered");
        callback();
    }, 1000);
}

register(function () {
    login(function () {
        addProductToCart(function () {
            checkOut(function () {
                payment(function () {
                    mailTrigger(function () {
                        console.log("done")
                    })
                })
            })
        })
    })
})