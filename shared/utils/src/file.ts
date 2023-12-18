import {
  excelExtMap,
  imageExtMap,
  isCsv,
  isDocument,
  isExcel,
  isImage,
  isPdf,
  isPowerPoint,
  isSupportedFile,
  isValidMimeType,
  isVideo,
  isWord,
  powerPointExtMap,
  videoExtMap,
  wordExtMap,
} from "./internal/file";
import { SupportedUnit, formatToUnit } from "./number";

export {
  isCsv,
  isDocument,
  isExcel,
  isImage,
  isPdf,
  isPowerPoint,
  isSupportedFile,
  isVideo,
  isWord,
};

export const byteTo = (size: number, unit: "MiB" | "KiB" | "GiB" = "MiB") => {
  switch (unit) {
    case "MiB":
      return size * 1024 * 1024;
    case "KiB":
      return size * 1024;
    case "GiB":
      return size * 1024 * 1024 * 1024;
    default:
      return size;
  }
};

export const formatFileSize = (
  size: number,
  unit: "MiB" | "KiB" | "B" | "GiB" = "MiB",
) => {
  let intlUnit: SupportedUnit;
  switch (unit) {
    case "MiB":
      intlUnit = "megabyte";
      break;
    case "KiB":
      intlUnit = "kilobyte";
      break;
    case "GiB":
      intlUnit = "gigabyte";
      break;
    default:
      intlUnit = "byte";
      break;
  }
  return formatToUnit(size, intlUnit);
};

export const getMimeExtension = (mimeType: string): string => {
  if (!isValidMimeType(mimeType)) {
    return "";
  }
  if (isImage(mimeType)) {
    return imageExtMap[mimeType];
  }
  if (isExcel(mimeType)) {
    return excelExtMap[mimeType];
  }
  if (isPowerPoint(mimeType)) {
    return powerPointExtMap[mimeType];
  }
  if (isWord(mimeType)) {
    return wordExtMap[mimeType];
  }
  if (isVideo(mimeType)) {
    return videoExtMap[mimeType];
  }

  return mimeType.split("/")[1] || "";
};

export const getFileExtension = (fileName: string) => {
  return fileName.split(".").pop();
};
