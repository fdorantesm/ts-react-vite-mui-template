// ----------------------------------------------------------------------

// Define more types here
const FORMAT_PDF = ['pdf'];
const FORMAT_TEXT = ['txt'];
const FORMAT_PHOTOSHOP = ['psd'];
const FORMAT_WORD = ['doc', 'docx'];
const FORMAT_EXCEL = ['xls', 'xlsx'];
const FORMAT_ZIP = ['zip', 'rar', 'iso'];
const FORMAT_ILLUSTRATOR = ['ai', 'esp'];
const FORMAT_POWERPOINT = ['ppt', 'pptx'];
const FORMAT_AUDIO = ['wav', 'aif', 'mp3', 'aac'];
const FORMAT_IMG = ['jpg', 'jpeg', 'gif', 'bmp', 'png', 'svg'];
const FORMAT_VIDEO = ['m4v', 'avi', 'mpg', 'mp4', 'webm'];

const iconUrl = (icon: string): string => `/assets/icons/files/${icon}.svg`;

// ----------------------------------------------------------------------

export function fileFormat(fileUrl?: string): string {
  let format = 'file';

  if (!fileUrl) return format;

  const fileType = fileTypeByUrl(fileUrl);

  if (FORMAT_TEXT.includes(fileType)) {
    format = 'txt';
  } else if (FORMAT_ZIP.includes(fileType)) {
    format = 'zip';
  } else if (FORMAT_AUDIO.includes(fileType)) {
    format = 'audio';
  } else if (FORMAT_IMG.includes(fileType)) {
    format = 'image';
  } else if (FORMAT_VIDEO.includes(fileType)) {
    format = 'video';
  } else if (FORMAT_WORD.includes(fileType)) {
    format = 'word';
  } else if (FORMAT_EXCEL.includes(fileType)) {
    format = 'excel';
  } else if (FORMAT_POWERPOINT.includes(fileType)) {
    format = 'powerpoint';
  } else if (FORMAT_PDF.includes(fileType)) {
    format = 'pdf';
  } else if (FORMAT_PHOTOSHOP.includes(fileType)) {
    format = 'photoshop';
  } else if (FORMAT_ILLUSTRATOR.includes(fileType)) {
    format = 'illustrator';
  }

  return format;
}

// ----------------------------------------------------------------------

export function fileThumb(fileUrl?: string): string {
  let thumb = iconUrl('ic_file');

  if (!fileUrl) return thumb;

  const fileType = fileTypeByUrl(fileUrl);

  if (FORMAT_AUDIO.includes(fileType)) {
    thumb = iconUrl('ic_audio');
  } else if (FORMAT_VIDEO.includes(fileType)) {
    thumb = iconUrl('ic_video');
  } else if (FORMAT_WORD.includes(fileType)) {
    thumb = iconUrl('ic_word');
  } else if (FORMAT_EXCEL.includes(fileType)) {
    thumb = iconUrl('ic_excel');
  } else if (FORMAT_POWERPOINT.includes(fileType)) {
    thumb = iconUrl('ic_powerpoint');
  } else if (FORMAT_PDF.includes(fileType)) {
    thumb = iconUrl('ic_pdf');
  } else if (FORMAT_PHOTOSHOP.includes(fileType)) {
    thumb = iconUrl('ic_pts');
  } else if (FORMAT_ILLUSTRATOR.includes(fileType)) {
    thumb = iconUrl('ic_ai');
  } else if (FORMAT_IMG.includes(fileType)) {
    thumb = fileUrl;
  } else if (FORMAT_ZIP.includes(fileType)) {
    thumb = iconUrl('ic_zip');
  } else if (FORMAT_TEXT.includes(fileType)) {
    thumb = iconUrl('ic_txt');
  }

  return thumb;
}

// ----------------------------------------------------------------------

export function fileTypeByUrl(fileUrl = ''): string {
  return fileUrl?.split('.').pop()?.toLowerCase() || '';
}

// ----------------------------------------------------------------------

export function fileNameByUrl(fileUrl?: string): string {
  return fileUrl?.split('/').pop()?.split('.')[0] || '';
}

// ----------------------------------------------------------------------

export interface FileData {
  key: string;
  name: string;
  path: string;
  size: string;
  type: string;
  preview: string;
}

export function fileData(file: File): FileData {
  return {
    key: file.name + file.lastModified, // Create a unique key
    name: file.name,
    path: file.name, // Use name as path for files
    size: `${(file.size / 1024).toFixed(2)} KB`,
    type: file.type,
    preview: URL.createObjectURL(file),
  };
}
