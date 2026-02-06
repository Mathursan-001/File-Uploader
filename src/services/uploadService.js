import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3Client from "../config/s3config.js";

export async function uploadToS3({ buffer, fileName, mimeType }) {
  const command = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET,
    Key: fileName,
    Body: buffer,
    ContentType: mimeType
  });

  await s3Client.send(command);
  return {
    bucket: process.env.AWS_S3_BUCKET,
    key: fileName
  };
}
