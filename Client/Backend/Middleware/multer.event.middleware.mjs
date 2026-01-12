import storage from "../Config/multer.event.config.mjs";
import multer from "multer";

const fileFilter = (req,file,cb) => {
    const allowedTypes = ['image/jpeg','image/jpg','image/png'];
    if(allowedTypes.includes(file.mimetype)){
        cb(null,true);
    }
    else{
        cb(new Error('Only JPEG,JPG,PNG are allowed'),false);
    }
}

const upload = multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{
        fileSize:10*1024*1024,
    },
});

export default upload; 