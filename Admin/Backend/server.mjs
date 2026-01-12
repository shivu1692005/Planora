import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';
import connectDB from './connectDB.mjs';

import User_routes from './Routes/user.routes.mjs';
import Organizer_routes from './Routes/organizer.routes.mjs';
import event_routes from './Routes/event.routes.mjs';
import states_routes from './Routes/states.routes.mjs';
import cities_routes from './Routes/cities.routes.mjs';
import categories_routes from './Routes/categories.routes.mjs';
import booking_routes from './Routes/booking.routes.mjs';
import mailer_routes from './Routes/mailer.routes.mjs';
import organizerPayment_routes from './Routes/organizerPayment.routes.mjs';
import admin_routes from './Routes/admin.routes.mjs';
import siteSettings_routes from './Routes/siteSettings.routes.mjs';
import contactMessages_routes from './Routes/contactMessages.routes.mjs';

// Config dotenv file to use all .env variables
dotenv.config();

// Creating Server and Defining port
const app = express();
const port = process.env.PORT;

// Middleware for Request
app.use(cors({
  origin: "http://localhost:5175",  // your React app
  credentials: true                 // <--- allow cookies
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use('/images',express.static('images'));

// connection to database
connectDB();

// Routes
app.use('/user',User_routes);
app.use('/organizer',Organizer_routes);
app.use('/event',event_routes);
app.use('/states',states_routes);
app.use('/cities',cities_routes);
app.use('/categories',categories_routes);
app.use('/booking',booking_routes);
app.use('/mailer',mailer_routes);
app.use('/organizerPayment',organizerPayment_routes);
app.use('/admin',admin_routes);
app.use('/siteSettings',siteSettings_routes);
app.use('/contactMessages',contactMessages_routes);


app.listen(port,()=>{
    console.log(`Server Running on http://localhost:${port}`);
});
