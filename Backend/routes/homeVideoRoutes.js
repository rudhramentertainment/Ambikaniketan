import express from "express";
import upload, { uploadVideo } from "../middleware/upload.js";
import { addHomeVideo, deleteVideo, getAllVideos } from "../controller/homeVideoController.js";


const homeVideo = express.Router();

homeVideo.post('/addvideo',uploadVideo.single("video"),addHomeVideo);
homeVideo.delete("/deletevideo/:id", deleteVideo);
homeVideo.get("/getVideo", getAllVideos);

export default homeVideo;