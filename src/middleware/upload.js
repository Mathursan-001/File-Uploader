import multer from "multer";

//Multer’s only job is to extract the uploaded file from the HTTP request and make it usable in Node.js.

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB
  }
});

export default upload;
