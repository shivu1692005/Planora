import multer from "multer";

const storage = multer.diskStorage({
    destination:(req,file,cb) => {
        cb(null,'images/event_pic/');
    },
    filename:(req,file,cb) => {
        cb(null,Date.now()+'-'+Math.floor(1000+Math.random()*900)+'-'+file.originalname);
    },
});

export default storage;