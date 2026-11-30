import { personalInfo } from '../data/portfolioData';

export async function openOrDownloadResume(onOpenFallback: () => void) {
  try {
    const res = await fetch(personalInfo.resumeUrl, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.toLowerCase().includes('pdf')) {
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = 'Vijay_E_QA_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
  } catch {
    // Fallback to ATS resume preview modal when PDF is not hosted yet
  }
  onOpenFallback();
}
