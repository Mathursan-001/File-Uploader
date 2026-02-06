import { v4 as uuidv4 } from "uuid";

export function generateFileName(originalName) {
  const extension = originalName.split(".").pop();
  return `${uuidv4()}.${extension}`;
}
