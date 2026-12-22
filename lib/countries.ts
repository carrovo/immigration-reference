const countryNames: Record<string, string> = {
  US: '美国',
  CA: '加拿大',
  AU: '澳大利亚',
  NZ: '新西兰',
  UK: '英国',
  HK: '中国香港',
  GR: '希腊',
};
export function countryName(code: string): string {
  return countryNames[code] ?? code;
}
