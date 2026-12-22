export const CV_PDF_PATH = '/assets/aistudio/Thuy_Nguyen_CV_2026-02_e14d7107.pdf';
export const CV_DOWNLOAD_FILENAME = 'Thuy_Nguyen_CV_2026-02.pdf';

export function downloadResumePdf(): void {
  const link = document.createElement('a');
  link.href = CV_PDF_PATH;
  link.download = CV_DOWNLOAD_FILENAME;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
