import storage from "../Config/multer.import.config.mjs";
import multer from "multer";

const fileFilter = (req,file,cb) => {
    const allowedTypes = ['application/json'];
    if(allowedTypes.includes(file.mimetype)){
        cb(null,true);
    }
    else{
        cb(new Error('Only Json File are allowed'),false);
    }
}

const upload = multer({
    storage:storage,
    fileFilter:fileFilter,
});

export default upload;