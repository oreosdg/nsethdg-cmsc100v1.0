import mongoose from "mongoose";//import lines
import jwt from "jsonwebtoken";

const SECRET = "secret-key"; // move to .env later

await mongoose.connect("mongodb://127.0.0.1:27017/FarmToTable", {});//connect this controller to a DataBase named "FarmToTable"

const User = mongoose.model('User', { //make a class called 'User' and connect this to the 'users' collection
    fName : String, //first name
    mName : String, //middle name
    lName : String, //last name
    userType : String, //user type - admin or customer
    uEmail : String, // email address
    password : String // password
}, 'users');

const Product = mongoose.model('Product', { //make a class called 'Product' and connect this to the 'products' collection
    prID : String, //product ID
    prName : String, //product Name
    prDesc :  String, //product Description
    prType : Number, //product type: 1 for crop, 2 for poultry
    prPrice : Number, //product price
    prQuantity : Number //quantity of said product
}, 'products');

const Transaction = mongoose.model('Transaction', { //make a class called 'Transaction' and connect this to the 'transactions' collection
    trID : String, //transaction ID
    prID : String, //reference to product ID in class Product
    orderQuantity : Number, //order quantity
    orderStatus : Number, //order status
    trEmail : String, // transaction email
    dateOrdered : Date, //date ordered
    time : String //time ordered, figure this one out later on how to make class Time
}, 'transactions');

//functions that will be used
async function addUser(user){
    let user_exists = await findUser(user.uEmail, user.password);//makes it so that there is only one unique email in the database
    if(user_exists.findUser===true){return {addUser: false};}
    await user.save();
    let data = await User.findOne(user);
    if(data){ return {addUser: true};
    }else{ return {addUser: false}};
}

async function findUser(uEmail, password){
    let found_user = await User.findOne({uEmail: uEmail, password: password});
    if(found_user){ return {findUser: true, userType: found_user.userType};
    }else{ return {findUser: false}};
}

async function findAllCustomers(){
    let all_customers = await User.find({userType: "Customer"});
    if(all_customers){ return {findAllCustomers: true, allCustomers: all_customers};
    }else{ return {findAllCustomers: false, allCustomers: []};}
}

async function addProduct(product){
    let product_exists = await findProduct(product.prName);
    if(product_exists.findProduct===true){ return {addProduct: false};}
    await product.save();
    let data = await Product.findOne(product);
    if(data){ return {addProduct: true};
    }else{ return {addProduct: false};}
}

async function findProduct(prName){
    let found_product = await Product.findOne({prName: prName});
    if(found_product){ return {findProduct: true};
    }else{ return {findProduct: false};}
}

async function findAllProducts(){
    let all_products = await Product.find({});
    if(all_products){ return {findAllProducts: true, allProducts: all_products};
    }else{ return {findAllProducts: false, allProducts: []};}
}

//constants that will be sent to router
const addUserDB = async(req, res) => {
    try{
        const user = new User({
            fName : req.body.fName,
            mName : req.body.mName,
            lName : req.body.lName,
            userType : req.body.userType || "Customer",
            uEmail : req.body.uEmail,
            password : req.body.password
        });
        const result = await addUser(user);
        console.log(result);

        if(result.addUser===true){
            return res.status(200).json({success: true});
        }else{
            return res.status(400).json({success: false});
        }
    }catch(err){
        console.error("Error: ", err);
        return res.status(500).json();
    }
};

const findUserDB = async(req, res) => {
    try{
        const uEmail = req.body.uEmail;
        const password = req.body.password;
        const result = await findUser(uEmail, password);

        if(result.findUser===false){//return 401 status code for unauthorized credentials
            return res.status(401).json();
        }

        const token = jwt.sign(//create a token upon finding the user
            { uEmail: uEmail, userType: result.userType}, //payload
            SECRET, //secret key
            {expiresIn: "1h"} //expiration time
        );

        return res.status(200).json({
            success: true,
            token,
            userType: result.userType
        }); //return a 200 OK status once token is created
    }catch(err){
        console.error("Error: ", err);
        return res.status(500).json();
    }
};

const findAllCustomersDB = async(req, res) => {
    try{
        const result = await findAllCustomers();//upon calling this constant, try to find all available customers by their userType

        if(result.findAllCustomers===false){//return 404 status code for not finding any
            return res.status(404).json({success: false, allCustomers: result.allCustomers});
        }

        return res.status(200).json({success: true, allCustomers: result.allCustomers });
    }catch(err){
        console.error("Error: ", err);
        return res.status(500).json();
    }
}

const addProductDB = async(req, res) => {
    try{
        const lastProduct = await Product.findOne().sort({ prId: -1 }); //get the last product
        let nextID = 1;//set the nextID a
        if (lastProduct) {
            nextID = Number(lastProduct.prID) + 1;
        }

        const product = new Product({
            prID : nextID, //product ID
            prName : req.body.prName, //product Name
            prDesc :  req.body.prDesc, //product Description
            prType : req.body.prType, //product type: 1 for crop, 2 for poultry
            prPrice : req.body.prPrice,
            prQuantity : req.body.prQuantity //quantity of said product
        });

        const result = await addProduct(product);
        console.log(result);

        if(result.addProduct===true){
            res.status(200).json({success: true});
        }else{
            res.status(400).json({success: false});
        }
    }catch(err){
        console.error("Error: ", err);
        return res.status(500).json();
    }
}

const findAllProductsDB = async(req, res) => {
    try{
        const result = await findAllProducts();
        
        if(result.findAllProducts===false){
            res.status(404).json({success: false, allProducts: result.allProducts})
        }

        res.status(200).json({success: true, allProducts: result.allProducts})
    }catch(err){
        console.error("Error: ", err);
        return res.status(500).json();
    }
}

export {addUserDB, findUserDB, findAllCustomersDB, addProductDB, findAllProductsDB};