import {addUserDB, findUserDB, findAllCustomersDB,  addProductDB, findAllProductsDB} from './controller.js' //import constants from our controller

const router = (app) => { //links in our backend router
    app.post('/add-user', addUserDB),
    app.post('/get-user', findUserDB),
    app.post('/get-all-customers', findAllCustomersDB),
    app.post('/add-product', addProductDB),
    app.post('/get-all-products', findAllProductsDB)
}

export default router; //export to server.js