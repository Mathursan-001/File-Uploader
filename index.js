import { PutObjectCommand } from "@aws-sdk/client-s3";
import { S3Client } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid";
import "dotenv/config";
import parser from "lambda-multipart-parser"

const s3 = new S3Client({
  region: process.env.REGION
});

export const handler = async (event) => {
  try {
    if (!event.body) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "No file received" })
      };
    }

    const result = await parser.parse(event);
    const file = result.files[0];

    console.log(file)
    //check payload recieved is binary base64 encoded
    // const buffer = event.isBase64Encoded
    //   ? Buffer.from(event.body, "base64")
    //   : Buffer.from(event.body);

    const key = `${uuidv4()}.csv`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET,
        Key: key,
        Body: file.content,
        ContentType: event.headers["content-type"] || "application/octet-stream"
      })
    );

    return {
      statusCode: 201,
      body: JSON.stringify({
        message: "Upload successful",
        s3Key: key
      })
    };

  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Upload failed" })
    };
  }
};
