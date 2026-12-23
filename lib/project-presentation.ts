import type { ProjectMeta } from '@/types/project';

export const destinations: Record<string, { english: string; scene: string; image: string }> = {
  US: { english: 'UNITED STATES', scene: '纽约滨水城市风景示意', image: '/images/destinations/us.webp' },
  CA: { english: 'CANADA', scene: '温哥华海湾与山景示意', image: '/images/destinations/ca.webp' },
  AU: { english: 'AUSTRALIA', scene: '悉尼港风景示意', image: '/images/destinations/au.webp' },
  NZ: { english: 'NEW ZEALAND', scene: '新西兰湖泊山地风景示意', image: '/images/destinations/nz.webp' },
  UK: { english: 'UNITED KINGDOM', scene: '伦敦泰晤士河风景示意', image: '/images/destinations/uk.webp' },
  HK: { english: 'HONG KONG', scene: '香港维多利亚港风景示意', image: '/images/destinations/hk.webp' },
  GR: { english: 'GREECE', scene: '希腊岛屿风景示意', image: '/images/destinations/gr.webp' },
};
export const destinationOrder = ['US', 'CA', 'AU', 'HK', 'NZ', 'UK', 'GR'];
export const projectCategories = [
  { id: 'all', label: '全部方向' },
  { id: 'talent', label: '人才发展' },
  { id: 'skilled', label: '技术移民' },
  { id: 'employer', label: '雇主担保' },
  { id: 'investment', label: '投资与居留' },
] as const;
export type ProjectCategory = (typeof projectCategories)[number]['id'];

const presentation: Record<string, { shortName: string; category: ProjectCategory; status: string; focus: string }> = {
  'us-eb1a': { shortName: 'EB-1A', category: 'talent', status: '职业移民', focus: '专业成就与持续认可' },
  'us-eb2-niw': { shortName: 'EB-2 NIW', category: 'talent', status: '职业移民', focus: '事业价值与推进能力' },
  'us-eb3': { shortName: 'EB-3', category: 'employer', status: '职业移民', focus: '真实岗位、劳工证与移民程序' },
  'ca-atlantic-aip': { shortName: 'Atlantic AIP', category: 'employer', status: '永久居民申请', focus: '指定雇主、工作邀请与省背书' },
  'au-employer-186': { shortName: 'ENS 186 · Direct Entry', category: 'employer', status: '永久居留签证', focus: '雇主提名、技能评估与类别条件' },
  'us-eb5': { shortName: 'EB-5', category: 'investment', status: '投资移民', focus: '合规投资与就业创造' },
  'ca-express-entry': { shortName: 'Express Entry', category: 'skilled', status: '永久居民申请', focus: '入池资格与邀请轮次' },
  'ca-pnp': { shortName: 'PNP', category: 'skilled', status: '省提名路径', focus: '省份需求与定居意向' },
  'au-skilled-189': { shortName: 'Subclass 189', category: 'skilled', status: '永久居留签证', focus: '职业评估与积分邀请' },
  'nz-skilled-migrant': { shortName: 'Skilled Migrant', category: 'skilled', status: '居留签证', focus: '技术工作与适用路径' },
  'uk-global-talent': { shortName: 'Global Talent', category: 'talent', status: '人才签证', focus: '专业领域与背书材料' },
  'hk-top-talent': { shortName: 'Top Talent Pass', category: 'talent', status: '人才入境计划', focus: '收入或学历及工作经历' },
  'gr-golden-visa': { shortName: 'Golden Visa', category: 'investment', status: '投资居留许可', focus: '投资适用性与维持条件' },
};
export function projectPresentation(project: ProjectMeta) {
  return presentation[project.slug] ?? {
    shortName: project.programTags[0] || project.title,
    category: 'all' as ProjectCategory,
    status: '项目参考',
    focus: '结合个人背景了解要求',
  };
}
export function destinationFor(code: string, projectSlug?: string) {
  if (code === 'CA' && projectSlug === 'ca-atlantic-aip') return { english: 'ATLANTIC CANADA', scene: '加拿大哈利法克斯港风景氛围示意', image: '/images/destinations/atlantic-canada.webp' };
  return destinations[code] ?? { english: code, scene: '海外城市风景示意', image: destinations.US.image };
}
