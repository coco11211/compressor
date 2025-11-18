export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function getDefaultFileName(files: string[], format: string): string {
  if (files.length === 1) {
    const baseName = files[0].split(/[/\\]/).pop()?.split('.')[0] || 'archive';
    return `${baseName}.${format}`;
  }
  return `archive_${Date.now()}.${format}`;
}
