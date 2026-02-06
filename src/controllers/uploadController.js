import { uploadToS3 } from "../services/uploadService.js";
import { generateFileName } from "../utils/util.js";

export async function uploadFile(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const fileName = generateFileName(req.file.originalname);

    console.log("Filename:"+fileName);

    await uploadToS3({
      buffer: req.file.buffer,
      fileName,
      mimeType: req.file.mimetype
    });

    return res.status(201).json({
      message: "File uploaded successfully",
      s3Key: fileName
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed" });
  }
}
