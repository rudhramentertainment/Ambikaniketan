import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import adminRoutes from './routes/adminRoutes.js';
import donateRoutes from './routes/donateRoutes.js';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
// import xss from 'xss-clean';
import morgan from 'morgan';  
import message from './routes/messageRoutes.js';
import cors from "cors";
import homeVideo from './routes/homeVideoRoutes.js';
import gallery from './routes/galleryRoutes.js';
import event from './routes/eventRoutes.js';


const app = express();

dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//security middlewares

app.use(helmet());
// app.use(mongoSanitize({
//     replaceWith: '_', // replaces unsafe characters instead of deleting query object
//   }));
// app.use(xss());
app.use(morgan('combined'));  //logging middleware

app.use(cors({
  origin : [process.env.FRONTEND_URL],
   methods: ["GET", "POST", "DELETE","PUT"],
   credentials : true
}));



// We need rawBody for webhook signature verification. Save rawBody on request.
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf.toString('utf8');
  },
  limit: '1mb'
}));



//admin routes
app.use('/api/admin',adminRoutes);
app.use('/api/donate',donateRoutes);
app.use('/api/message',message);
app.use('/api/homevideo',homeVideo);
app.use("/api/galleryphoto",gallery);
app.use("/api/event",event);

app.use("/uploads", express.static("uploads"));


app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

connectDB();

