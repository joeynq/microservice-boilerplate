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

declare global {
  interface File {
    formatSize(unit?: "MiB" | "KiB" | "B" | "GiB"): string;
    getExtension(): string | undefined;
    isSupported(): boolean;
    is(
      type:
        | "csv"
        | "document"
        | "excel"
        | "image"
        | "pdf"
        | "powerpoint"
        | "video"
        | "word",
    ): boolean;
    isSmallerThan(size: number): boolean;
  }
}

File.prototype.formatSize = function (
  unit: "MiB" | "KiB" | "B" | "GiB" = "MiB",
) {
  return formatFileSize(this.size, unit);
};

File.prototype.getExtension = function () {
  return getFileExtension(this.name);
};

File.prototype.isSupported = function () {
  return isSupportedFile(this.type);
};

File.prototype.is = function (
  type:
    | "csv"
    | "document"
    | "excel"
    | "image"
    | "pdf"
    | "powerpoint"
    | "video"
    | "word",
) {
  switch (type) {
    case "csv":
      return isCsv(this.type);
    case "document":
      return isDocument(this.type);
    case "excel":
      return isExcel(this.type);
    case "image":
      return isImage(this.type);
    case "pdf":
      return isPdf(this.type);
    case "powerpoint":
      return isPowerPoint(this.type);
    case "video":
      return isVideo(this.type);
    case "word":
      return isWord(this.type);
    default:
      return false;
  }
};

File.prototype.isSmallerThan = function (size: number) {
  return this.size < size;
};
