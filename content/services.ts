import { siteContent } from './site';

type ServiceDetail = {
  english: string; image: string; imageAlt: string; headline: string; intro: string;
  needs: string[]; support: { title: string; text: string }[]; preparation: string[];
  questions: { question: string; answer: string }[];
  subServices?: string[];
  pathways?: { title: string; description: string; href: string; label: string }[];
  projectGroups: { title: string; description: string; slugs: string[] }[];
};

const details: Record<string, ServiceDetail> = {
  'skilled-talent': {
    english: 'TALENT & OPPORTUNITY', image: '/images/lifestyle/technical.webp', imageAlt: '工程师开展技术研发的职业场景示意',
    headline: '让专业积累，成为下一程的起点。',
    intro: '每个人的教育经历、职业积累与专业成果都不相同。先梳理已有背景，再分别了解技术类与人才类路径，找到值得进一步讨论的方向。',
    needs: ['希望了解学历、语言与工作经验可以对应哪些申请方向。', '已有科研、技术、艺术或商业等领域的积累，希望梳理专业成果。', '正在比较不同目的地，想把职业发展与家庭生活放在一起考虑。'],
    support: [
      { title: '梳理专业背景', text: '围绕教育、职业经历与成果，整理个人背景和需要进一步了解的问题。' },
      { title: '比较申请方向', text: '区分技术类与人才类路径，结合目的地与个人目标讨论可进一步了解的项目。' },
      { title: '明确准备重点', text: '帮助梳理学历、工作经历、语言及专业成果等材料的准备思路。' },
      { title: '沟通后续安排', text: '根据具体方向讨论咨询与申请准备步骤，明确各阶段需要确认的事项。' },
    ],
    preparation: ['简要履历：教育背景、专业、工作岗位与任职经历。', '已有的语言成绩、职业资格或技能评估情况（如有）。', '能概括专业积累的成果清单，例如研究、作品、奖项或实际应用。', '意向目的地、家庭安排及希望实现的职业与生活目标。'],
    questions: [
      { question: '技术类和人才类有什么不同？', answer: '不同路径关注的背景与证据不同。这里分开整理，方便先了解方向；是否适合具体项目，需要结合个人情况与该项目的现行要求判断。' },
      { question: '还没有整理完材料，可以先咨询吗？', answer: '可以先准备一份简历与主要问题清单。从已有信息开始，沟通后再明确需要补充哪些内容。' },
    ],
    projectGroups: [
      { title: '技术类方向', description: '从学历、职业经历、语言及目的地需求等方面开始了解。', slugs: ['ca-express-entry', 'ca-pnp', 'au-skilled-189', 'nz-skilled-migrant'] },
      { title: '人才类方向', description: '从专业积累、成果与发展计划等方面开始了解。', slugs: ['us-eb1a', 'us-eb2-niw', 'uk-global-talent', 'hk-top-talent'] },
    ],
  },
  investment: {
    english: 'A WORLD OF POSSIBILITIES', image: '/images/destinations/gr.webp', imageAlt: '希腊岛屿生活风景氛围示意',
    headline: '从家庭目标出发，看清投资与身份的关系。',
    intro: '海外规划涉及生活安排，也涉及资金与长期责任。先区分投资移民与投资居留，分别了解身份性质、申请准备与后续条件，再讨论适合家庭的方向。',
    needs: ['希望比较不同目的地的投资移民或居留方向。', '关注家庭生活、子女教育与长期身份安排之间的衔接。', '希望先了解资料准备、资金说明与后续维持事项。'],
    support: [
      { title: '厘清家庭目标', text: '沟通目的地偏好、家庭成员安排与长期生活计划。' },
      { title: '区分身份路径', text: '比较投资移民与投资居留的定位，整理需要向专业人士确认的问题。' },
      { title: '梳理准备事项', text: '围绕资金背景、家庭资料和相关证明，沟通材料准备方向。' },
      { title: '了解后续责任', text: '提醒关注项目的后续条件、身份维持事项及投资本身的风险。' },
    ],
    preparation: ['家庭成员情况与主要规划目标。', '意向目的地、可接受的准备周期和大致预算范围。', '资金来源与资产背景的概括说明，初次咨询无需发送账户明细。', '对居住、教育、工作与后续身份安排最关心的问题。'],
    questions: [
      { question: '投资居留等同于永久居民或国籍吗？', answer: '这些是不同概念，不能混为一谈。具体项目可取得何种身份、如何续期以及后续路径，应逐项查阅该项目详情与官方信息。' },
      { question: '这里推荐的是具体投资产品吗？', answer: '本页介绍咨询服务与项目了解方向，不提供具体资产或收益推荐。具体投资、法律与税务问题，应由相应专业人士结合情况审阅。' },
    ],
    projectGroups: [
      { title: '投资移民方向', description: '先了解申请定位、资金准备与投资风险。', slugs: ['us-eb5'] },
      { title: '投资居留方向', description: '先了解居留许可的性质及后续维持事项。', slugs: ['gr-golden-visa'] },
    ],
  },
  family: {
    english: 'CLOSER TOGETHER', image: '/images/lifestyle/family.webp', imageAlt: '一家人在公园散步的家庭生活示意',
    headline: '让家人的下一程，慢慢靠近。',
    intro: '家庭团聚的起点，是了解彼此的身份、居住安排与真实需求。围绕配偶、子女或父母的团聚计划，先把家庭情况说清楚，再讨论对应的咨询方向。',
    needs: ['希望了解与配偶共同生活所需准备的事项。', '计划为子女或父母了解团聚相关申请方向。', '家庭成员分居不同国家，希望梳理团聚与生活安排。'],
    support: [
      { title: '了解家庭情况', text: '沟通家庭成员关系、所在地点与现有身份情况。' },
      { title: '梳理团聚目标', text: '明确计划团聚的对象、目的地与希望实现的生活安排。' },
      { title: '整理证明思路', text: '围绕亲属关系、身份与居住等信息，沟通资料准备方向。' },
      { title: '讨论准备步骤', text: '列出需要核对的问题，结合具体国家与类别确认下一步。' },
    ],
    preparation: ['计划团聚的家庭成员及彼此关系。', '家庭成员目前所在国家、现有身份及有效期的概括信息。', '已有的亲属关系材料情况，无需在初次沟通时发送证件原件。', '希望团聚的地点、时间安排与需要协调的家庭事项。'],
    questions: [
      { question: '父母、配偶和子女的办理方式一样吗？', answer: '不同亲属关系及目的地对应的申请类别可能不同，需要先确认家庭情况，再了解具体类别。' },
      { question: '还没确定团聚时间，可以先了解吗？', answer: '可以先沟通现有身份、家庭关系和大致目标，把需要核对的事项整理出来。' },
    ], projectGroups: [],
  },
  study: {
    english: 'ROOM TO GROW', image: '/images/lifestyle/education.webp', imageAlt: '孩子们在老师引导下阅读的教育场景示意',
    headline: '让学习的下一站，多一份从容。',
    intro: '无论是为孩子了解海外学习，还是为自己规划新的学习阶段，都可以从学习目标与家庭安排开始。围绕学生签证，梳理申请信息与材料准备。',
    needs: ['已有学习方向，希望了解学生签证的准备事项。', '正在为孩子规划海外学习，需要同步考虑家庭安排。', '希望梳理学习经历、计划与相关证明材料之间的联系。'],
    support: [
      { title: '沟通学习目标', text: '了解学习阶段、意向目的地、课程方向及时间安排。' },
      { title: '梳理申请信息', text: '结合已有录取或申请进展，整理学生签证咨询所需的信息。' },
      { title: '明确材料准备', text: '围绕教育经历、学习安排与资金说明等沟通准备思路。' },
      { title: '考虑家庭衔接', text: '如涉及未成年学生，进一步整理家庭对陪伴与生活安排的疑问。' },
    ],
    preparation: ['当前学习阶段、教育经历和语言学习情况。', '意向国家、学校或课程；已有录取及申请进展（如有）。', '计划入学时间及家庭对学习安排的主要考虑。', '大致费用准备情况，以及对签证或家庭陪伴的疑问。'],
    questions: [
      { question: '还没有拿到录取，可以咨询吗？', answer: '可以先沟通学习方向与大致安排，明确现阶段可整理的信息；具体签证准备需结合实际进展。' },
      { question: '学生签证咨询包含学校录取承诺吗？', answer: '学生签证与学校录取是不同环节。本页围绕学生签证咨询；选校、申请或其他服务是否涉及，应另行与顾问确认。' },
    ], projectGroups: [],
  },
  work: {
    english: 'YOUR NEXT OPPORTUNITY', image: '/images/lifestyle/career.webp', imageAlt: '专业人士在开放工作空间交流的职业场景示意',
    headline: '让职业计划，与海外生活一起向前。',
    intro: '从意向岗位、雇主安排与个人经历出发，了解工作签证相关的准备方向。先说清楚已有进展，再梳理哪些信息需要与雇主及相关专业人士进一步确认。',
    needs: ['已有海外工作机会，希望了解签证咨询与资料准备。', '计划跨国调动或职业发展，希望先梳理需要确认的事项。', '正在比较工作签证与其他长期规划方向。'],
    support: [
      { title: '了解职业计划', text: '沟通意向国家、岗位、工作内容与目前进展。' },
      { title: '梳理雇主信息', text: '整理已有聘用或调动安排，以及需要与雇主核对的事项。' },
      { title: '整理个人资料', text: '围绕教育、职业履历与资格证明，明确材料准备方向。' },
      { title: '衔接生活安排', text: '结合工作时间计划与家庭需求，讨论下一步需要了解的问题。' },
    ],
    preparation: ['简要履历、学历与职业资格情况。', '意向岗位、目的地与已有工作机会的基本信息。', '聘用、派遣或内部调动的进展（如有）。', '现有身份、预计工作时间与家庭随行方面的疑问。'],
    questions: [
      { question: '还没有雇主，可以先咨询吗？', answer: '可以先了解需要核对的方向。不同路径对雇主与工作安排的要求可能不同，需要结合具体目的地与个人情况讨论。' },
      { question: '工作签证咨询是否包含找工作？', answer: '签证咨询与招聘是不同服务。本页不承诺提供职位或就业机会，具体服务范围请在沟通时确认。' },
    ], projectGroups: [],
  },
  travel: {
    english: 'EXPLORE MORE', image: '/images/destinations/nz.webp', imageAlt: '新西兰湖泊与山地旅行风景示意',
    headline: '把远方的期待，准备得更具体。',
    intro: '从真实的出行目的与行程计划出发，了解旅游签证的资料准备事项。把时间、同行安排与现有材料梳理清楚，让行前沟通更有重点。',
    needs: ['计划出国旅行，希望了解签证材料准备。', '与家人同行，需要梳理各成员的资料与安排。', '已有出行想法，希望先确认签证咨询需要哪些信息。'],
    support: [
      { title: '明确出行需求', text: '了解目的地、出行目的、同行人员与计划停留安排。' },
      { title: '梳理现有背景', text: '沟通职业、学习及以往出行等基本信息。' },
      { title: '整理材料思路', text: '围绕行程、费用安排与个人背景，讨论需要准备的资料。' },
      { title: '了解行前事项', text: '整理签证相关问题，以及需要进一步查阅的目的地信息。' },
    ],
    preparation: ['意向国家、出行目的与大致日期。', '预计停留时间、同行人员及初步行程。', '当前职业或学习情况，以及已有出行记录的概括信息。', '护照有效期、既往签证情况与需要说明的问题。'],
    questions: [
      { question: '行程还没有完全确定，可以先咨询吗？', answer: '可以先提供大致目的地、日期与同行安排，再沟通现阶段需要准备的信息。' },
      { question: '旅游、探亲和商务出行可以直接按同一类别准备吗？', answer: '应按真实出行目的了解相应类别。若涉及探亲、商务等安排，请先向顾问说明，再确认咨询方向。' },
    ], projectGroups: [],
  },
};

// Separate the two immigration directions while preserving the original combined URL.
details.skilled = {
  ...details['skilled-talent'], english: 'SKILLS & NEW HORIZONS',
  headline: '让职业经历，连接新的生活方向。',
  intro: '从学历、语言、职业经历与目的地需求出发，了解技术类移民。先梳理个人背景与已有准备，再逐项了解不同国家和地区的申请路径。',
  needs: ['希望结合学历、语言与职业经历了解技术类移民方向。', '正在比较加拿大、澳大利亚或新西兰等目的地。', '希望把职业发展、家庭目标与材料准备放在一起考虑。'],
  support: [
    { title: '梳理职业经历', text: '整理教育、任职经历、主要职责和已有职业资格。' },
    { title: '了解技术类路径', text: '结合目的地偏好，分别阅读相关项目的定位与要求。' },
    { title: '明确准备重点', text: '梳理语言、学历及职业相关证明，了解需要进一步确认的事项。' },
    { title: '衔接家庭安排', text: '结合个人计划与家庭目标，讨论下一步咨询和准备顺序。' },
  ],
  preparation: ['教育背景、专业、岗位及主要工作职责。', '语言成绩、职业资格及技能评估情况（如有）。', '意向国家或地区与现阶段的材料准备情况。', '职业发展、居住与家庭安排的主要目标。'],
  questions: [
    { question: '技术移民与人才移民要一起考虑吗？', answer: '可以先了解两类方向，再结合自己的经历与目标比较。本页以技术类路径为重点，专业成果相关方向可进入人才移民页了解。' },
    { question: '各目的地的准备要求是否一样？', answer: '不同路径关注的背景与证明可能不同，应分别查阅项目详情与官方信息，再确定具体准备方向。' },
  ],
  projectGroups: [details['skilled-talent'].projectGroups[0]],
};
details.talent = {
  ...details['skilled-talent'], english: 'TALENT BEYOND BORDERS',
  image: '/images/lifestyle/career.webp', imageAlt: '专业人士交流发展的职业场景示意',
  headline: '让专业成果，打开更多可能。',
  intro: '从专业成就、成果影响与未来发展计划出发，了解人才相关路径。先把自己的积累讲清楚，再区分不同项目的申请定位与证据重点。',
  needs: ['在科研、技术、艺术、教育或商业等领域已有一定积累。', '希望梳理研究、作品、奖项或实际应用等专业成果。', '想了解人才相关路径，并比较不同目的地的身份性质与后续安排。'],
  support: [
    { title: '整理专业积累', text: '围绕教育、任职与代表性成果，形成清晰的背景概览。' },
    { title: '梳理成果证据', text: '整理成果、评价、应用与影响等材料，明确待补充的信息。' },
    { title: '比较人才路径', text: '区分职业移民、人才签证与入境计划，了解不同项目定位。' },
    { title: '沟通发展目标', text: '结合专业计划和家庭安排，讨论进一步咨询与准备重点。' },
  ],
  preparation: ['个人简历与专业领域概述。', '代表性成果、奖项、作品或研究清单。', '成果应用、外部评价或影响的概括说明（如有）。', '未来专业计划、意向目的地及家庭目标。'],
  questions: [
    { question: '这里的人才路径都属于永久移民吗？', answer: '不是。相关资料涵盖职业移民、人才签证及入境计划，取得的身份和后续条件不同，需要分别阅读。' },
    { question: '需要先有完整的成果材料吗？', answer: '可以先提供履历和代表性成果清单，再沟通哪些信息值得进一步整理。具体项目仍需结合个人情况与现行要求判断。' },
  ],
  projectGroups: [details['skilled-talent'].projectGroups[1]],
};
details['employer-sponsored'] = {
  english: 'CAREERS & IMMIGRATION', image: '/images/destinations/ca.webp', imageAlt: '加拿大温哥华城市风景氛围示意',
  headline: '从真实的职业机会，了解长期规划。',
  intro: '雇主相关路径涉及申请人、岗位与雇主等多个方面。先说明工作机会与职业背景，再分别了解目的地的雇主要求、申请程序与身份性质，把工作安排和移民目标衔接起来。',
  needs: ['已有海外雇主或工作机会，希望了解相关移民方向。', '计划内部调动或长期职业发展，想梳理雇主与个人分别需要确认的事项。', '希望比较雇主相关移民路径与临时工作许可之间的区别。'],
  support: [
    { title: '了解岗位与背景', text: '沟通真实工作机会、主要职责、职业经历与意向目的地。' },
    { title: '梳理雇主安排', text: '整理雇主、聘用进展及相关资料，明确需要向雇主核对的问题。' },
    { title: '比较身份路径', text: '区分临时工作安排与移民方向，逐项了解具体项目的定位。' },
    { title: '明确协作步骤', text: '讨论申请人、雇主及相关专业人士需要分别确认的事项。' },
  ],
  preparation: ['个人简历、学历、职业资格与任职经历。', '意向岗位、工作职责与雇主基本信息（如有）。', '已有聘用、派遣或内部调动安排的进展。', '当前身份、意向目的地与长期居住及家庭目标。'],
  questions: [
    { question: '雇主担保与工作签证是一回事吗？', answer: '不能简单等同。工作许可、临时签证与移民申请的身份性质及程序可能不同，应按目的地与具体类别分别了解。' },
    { question: '没有雇主，可以先咨询吗？', answer: '可以先梳理背景与目标；是否需要雇主、雇主与岗位应满足哪些条件，要按具体路径确认。本页不提供职位或雇主匹配承诺。' },
  ], projectGroups: [],
  pathways: [
    { title: '美国 · EB-3 职业移民', description: '先了解雇主、长期岗位及劳工证等方面的要求与适用程序。', href: 'https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-third-preference-eb-3/', label: 'USCIS 官方介绍' },
    { title: '加拿大 · 省提名方向', description: '各省类别及要求不同，涉及雇主或工作机会的方向需按省份具体核对；省提名并非全部要求雇主。', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html', label: 'IRCC 官方介绍' },
    { title: '澳大利亚 · 雇主提名方向', description: '可从 Employer Nomination Scheme（186）官方页面了解雇主提名的具体类别与要求。', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/employer-nomination-scheme-186', label: '澳大利亚内政部官方介绍' },
  ],
};
details.visas = {
  english: 'STUDY · WORK · TRAVEL', image: '/images/destinations/nz.webp', imageAlt: '海外旅行目的地湖泊山地氛围示意',
  headline: '学习、工作或旅行，从出行目的开始。',
  intro: '把学生、工作与旅游签证集中到一个入口。先根据真实目的选择方向，再了解相应的资料准备与咨询事项。长期移民目标可同时在对应的移民服务板块进一步了解。',
  needs: ['正在规划海外学习，希望了解学生签证。', '已有职业计划或工作安排，希望了解工作签证。', '计划海外旅行，希望梳理行程与旅游签证资料。'],
  support: [
    { title: '明确出行目的', text: '先区分学习、工作、旅行等需求，再讨论适合了解的类别。' },
    { title: '梳理已有进展', text: '沟通学习申请、工作机会或行程安排目前进行到哪一步。' },
    { title: '整理准备重点', text: '按具体方向整理背景、目的、时间安排与相关证明信息。' },
    { title: '确认下一步', text: '结合目的地与个人情况，明确需要进一步核对的事项。' },
  ],
  preparation: ['真实出行目的、意向目的地与大致时间。', '当前学习、工作与家庭背景的概括说明。', '录取、工作机会或旅行计划的已有进展（如有）。', '现有身份、既往签证与最关心的问题。'],
  questions: [
    { question: '还没有确定应该了解哪类签证？', answer: '可以先说清楚出行目的与目前进展，再沟通需要进一步了解的方向，不必先自行套用类别。' },
    { question: '有工作安排，就等于可以申请移民吗？', answer: '工作签证与移民路径应分别确认。若关注长期居住，可以同时了解雇主担保、技术移民或其他相关板块。' },
  ], projectGroups: [], subServices: ['study', 'work', 'travel'],
};

export const services = siteContent.services.map(service => ({ ...service, ...details[service.slug] }));
export const primaryServices = ['skilled', 'talent', 'employer-sponsored', 'investment', 'family', 'visas'].map(slug => services.find(service => service.slug === slug)!);
export function getService(slug: string) { return services.find(service => service.slug === slug); }
