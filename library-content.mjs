export const covers = [
  ['operations', 'Business software'], ['software', 'Code and development'], ['ecommerce', 'E-commerce'],
  ['ai', 'AI and automation'], ['marketing', 'Digital marketing'], ['leadgen', 'Sales planning'],
  ['biztech', 'Business planning'], ['network', 'Networks and servers'], ['cctv', 'CCTV'],
  ['retail', 'Retail'], ['education', 'Education'], ['healthcare', 'Healthcare'],
  ['manufacturing', 'Manufacturing'], ['fintech', 'Fintech'], ['hospitality', 'Hospitality'],
];

export function imageAddress(value) {
  if (typeof value !== 'string') return null;
  if (/^assets\/photos\/[a-z0-9-]+\.webp$/.test(value)) return value;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    return null;
  }
  return null;
}

export function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
