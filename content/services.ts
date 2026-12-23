import { siteContent } from './site';

type ServiceDetail = {
  english: string; image: string; imageAlt: string; headline: string; intro: string;
  needs: string[]; support: { title: string; text: string }[]; preparation: string[];
  questions: { question: string; answer: string }[];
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

export const services = siteContent.services.map(service => ({ ...service, ...details[service.slug] }));
export function getService(slug: string) { return services.find(service => service.slug === slug); }
