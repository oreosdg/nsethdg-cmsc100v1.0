import express from 'express'; //import lines
import cors from 'cors';

const app = express(); //lets us create an app from express package

app.use( //app will only allow cross origin resource sharing to our frontend server
    cors({//of methods GET and POST and allows cookies to be passed for authentication and authorization
        origin : "http://localhost:5173",
        methods : ["GET", "POST"],
        credentials : true
    })
);
app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get('/', (req, res) => {//our homepage for the backend server
    res.send('Welcome to the Homepage!');//should be deleted once the code is done
})

import router from './router.js';//imports router from router.js. makes this more organized
router(app);//pass through app to the router
app.listen(3000);//the app will be listening to port 3000. console.log here makes it easier
console.log("Server running at port 3000...");//to check