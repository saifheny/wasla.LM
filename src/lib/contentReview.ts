type ImageReviewer = { reviewImage: (src: string) => Promise<boolean> };
let reviewer: Promise<ImageReviewer> | undefined;

function normalizeText(text: string) {
  return text.normalize('NFKC').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function hasExplicitText(text: string): boolean {
  const value = normalizeText(text);
  return /(?:جماع جنسي|ممارسه الجنس|ممارسه جنسيه صريحه|اعضاء تناسليه عاريه|مشاهد جنسيه صريحه|sexually explicit|explicit sexual (?:act|content|image)|pornographic (?:video|image)|hardcore porn)/i.test(value);
}

export async function reviewLocalContent(text: string, images: string[] = []): Promise<'allowed' | 'rejected' | 'unavailable'> {
  if (hasExplicitText(text)) return 'rejected';
  if (!images.length) return 'allowed';
  try {
    if (!reviewer) {
      const url = new URL('./assets/wasla.moderation.js', document.baseURI).href;
      reviewer = import(url).catch(error => { reviewer = undefined; throw error; });
    }
    const module = await reviewer;
    for (const image of images) {
      if (!(await module.reviewImage(image))) return 'rejected';
    }
    return 'allowed';
  } catch {
    return 'unavailable';
  }
}
