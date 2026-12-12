// Small, dependency-free validators. Each returns an error string or null.

export const isBlank = (v) => v == null || String(v).trim() === '';

export const requiredText = (value, message) => (isBlank(value) ? message : null);

export const minLength = (value, min, message) =>
  !isBlank(value) && String(value).trim().length < min ? message : null;

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());

export const FILE_RULES = {
  allowedExtensions: ['pdf', 'doc', 'docx', 'txt', 'png', 'jpg', 'jpeg', 'zip', 'py'],
  maxMb: 10,
};

export function validateFile(file, rules = FILE_RULES) {
  if (!file) return 'Choose a file to upload.';
  const ext = file.name.split('.').pop().toLowerCase();
  if (!rules.allowedExtensions.includes(ext)) {
    return `.${ext} files can't be uploaded. Use ${rules.allowedExtensions.map((e) => e.toUpperCase()).join(', ')}.`;
  }
  if (file.size > rules.maxMb * 1024 * 1024) {
    return `This file is larger than ${rules.maxMb} MB. Choose a smaller file.`;
  }
  return null;
}

/** Removes null/empty entries so `Object.keys(errors).length` means "has errors". */
export const compact = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => Boolean(message)));
