import Link from 'next/link';
import Image from 'next/image';
import { destinationFor } from '@/lib/project-presentation';
import './home.css';
import { getProjects } from '@/lib/content';
import { SearchBox } from '@/components/SearchBox';
import { siteContent } from '@/content/site';
import { countryName } from '@/lib/countries';

const countries: Record<string, string> = { US: '美国', CA: '加拿大' };
const serviceImages = [
  { src: '/images/lifestyle/career.webp', alt: '专业人士交流学习的氛围示意', label: 'TALENT & OPPORTUNITY', href: '/projects' },
  { src: '/images/destinations/gr.webp', alt: '希腊岛屿生活风景示意', label: 'A WORLD OF POSSIBILITIES', href: '/projects?type=investment' },
  { src: '/images/lifestyle/family.webp', alt: '一家人在滨水公园散步的生活示意', label: 'CLOSER TOGETHER', href: '/contact' },
  { src: '/images/lifestyle/education.webp', alt: '孩子们在老师引导下阅读的教育场景示意', label: 'ROOM TO GROW', href: '/contact' },
  { src: '/images/lifestyle/career.webp', alt: '开放工作空间内交流的职业场景示意', label: 'YOUR NEXT OPPORTUNITY', href: '/contact' },
  { src: '/images/destinations/nz.webp', alt: '新西兰湖泊与山地旅行风景示意', label: 'EXPLORE MORE', href: '/contact' },
];
const labels: Record<string, { name: string; subtitle: string }> = {
  'us-eb1a': { name: 'EB-1A', subtitle: '杰出人才移民' },
  'us-eb2-niw': { name: 'EB-2 NIW', subtitle: '国家利益豁免' },
  'ca-express-entry': { name: 'Express Entry', subtitle: '加拿大快速通道' },
};

export default function HomePage() {
  const projects = getProjects();
  const featured = ['us-eb1a', 'us-eb2-niw', 'ca-express-entry'].flatMap((slug) =>
    projects.filter((p) => p.slug === slug),
  );
  return (
    <div className="home-page">
      <section className="hero container home-hero" aria-labelledby="hero-title">
        <div className="home-hero-copy"><p className="eyebrow">A CLEARER PATH FORWARD</p>
        <h1 id="hero-title">
          看见更多可能。
          <br />
          <span>从清晰的规划开始。</span>
        </h1>
        <p className="hero-description">
          佳鼎出国咨询，陪伴个人与家庭规划海外生活。
          <br className="desktop-break" />
          从移民、签证到子女教育与登陆安家，从你的需求出发。
        </p>
        <div className="hero-actions">
          <Link href="/projects" className="button button-primary">
            探索移民项目 <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/contact" className="text-link">
            微信与邮箱咨询 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-hero-signature"><span aria-hidden="true" /> 昆明 · 美国 <i /> 从家庭需求，到海外日常</div>
        </div>
        <figure className="home-hero-visual">
          <Image src="/images/lifestyle/family.webp" alt="一家三口在滨水公园散步的生活氛围示意" fill sizes="(max-width: 760px) 100vw, 560px" priority unoptimized />
          <figcaption><small>FOR THE LIFE YOU IMAGINE</small><span>更好的下一程，<br />是生活的每一天。</span></figcaption>
          <span className="home-photo-marker" aria-hidden="true">↗</span>
        </figure>
        <div className="hero-index">
          <span>了解项目</span>
          <i aria-hidden="true" />
          <span>梳理背景</span>
          <i aria-hidden="true" />
          <span>准备下一步</span>
        </div>
      </section>
      <section className="section container" aria-labelledby="services-title">
        <div className="section-heading">
          <div><p className="eyebrow">OUR SERVICES</p><h2 id="services-title">从身份规划，到海外生活。</h2></div>
          <Link href="/contact" className="text-link">聊聊你的需求 →</Link>
        </div>
        <div className="service-grid">
          {siteContent.services.map((service, index) => (
            <Link href={serviceImages[index].href} className="home-service-card" key={service.title}>
              <div className="home-service-image"><Image src={serviceImages[index].src} alt={serviceImages[index].alt} fill sizes="(max-width: 760px) 100vw, 360px" unoptimized /><span aria-hidden="true">0{index + 1}</span></div>
              <div className="home-service-copy"><small>{serviceImages[index].label}</small><h3>{service.title}<span aria-hidden="true">↗</span></h3><p>{service.description}</p></div>
            </Link>
          ))}
        </div>
        <div className="destination-overview">
          <div className="home-destination-intro"><div><p className="eyebrow">WHERE WILL LIFE TAKE YOU?</p><h3>世界很大，找到向往的那一处。</h3></div><Link href="/projects" className="text-link">探索目的地 ↗</Link></div>
          <p>美国、加拿大、澳新、英国、欧洲及亚洲多个目的地的移民与签证咨询。</p>
          <ul>{siteContent.destinations.map(destination => {
            const country = projects.find(project => countryName(project.country) === destination)?.country;
            return <li key={destination}><Link href={country ? `/projects?country=${country}` : '/contact'}>{destination} <span aria-hidden="true">↗</span></Link></li>;
          })}</ul>
          <p className="section-note">欧洲方向涵盖希腊、葡萄牙、西班牙、塞浦路斯、马耳他等。具体项目与办理范围，请向顾问咨询。</p>
        </div>
      </section>
      <section className="section section-soft" aria-labelledby="programs-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE THE POSSIBILITIES</p>
              <h2 id="programs-title">热门项目，先从这里了解。</h2>
            </div>
            <Link href="/projects" className="text-link">
              全部项目 <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="program-grid">
            {featured.map((project, i) => {
              const label = labels[project.slug];
              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className={`program-card program-${project.country.toLowerCase()}`}
                >
                  <div className="home-program-image"><Image src={destinationFor(project.country).image} alt="" fill sizes="(max-width: 760px) 100vw, 360px" unoptimized /><div className="card-top"><span>{countries[project.country] ?? project.country}</span><span className="card-index">0{i + 1}</span></div></div>
                  <div className="program-copy">
                    <h3>{label?.name ?? project.title}</h3>
                    <p className="program-subtitle">{label?.subtitle ?? project.programTags[0]}</p>
                    <p className="program-summary">{project.summary}</p>
                  </div>
                  <div className="card-bottom">
                    <span>了解项目</span>
                    <span className="circle-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="section-note">
            以下为已整理的项目参考资料。更多国家与项目可通过微信或邮箱咨询，请结合各项目核对日期与官方信息阅读。
          </p>
        </div>
      </section>
      <section className="section container approach" aria-labelledby="approach-title">
        <div>
          <p className="eyebrow">ONE STEP AT A TIME</p>
          <h2 id="approach-title">
            把复杂的选择，
            <br />
            拆成清晰的步骤。
          </h2>
          <p className="section-description">
            不必急于决定。先了解，再比较，
            <br />
            让每一步都有自己的依据。
          </p>
        </div>
        <ol className="step-list">
          {[
            ['01', '了解可选方向', '按国家与项目浏览资料，了解不同路径的基本要求。'],
            ['02', '梳理个人背景', '整理教育、工作与个人目标，形成自己的规划起点。'],
            ['03', '与佳鼎顾问沟通', '通过微信或邮箱交流背景与目标，一起讨论下一步。'],
          ].map(([number, title, description]) => (
            <li key={number}>
              <span className="step-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="about" className="section section-soft" aria-labelledby="about-title">
        <div className="container about-grid">
          <figure className="home-about-visual">
            <Image src="/images/destinations/us.webp" alt="纽约滨水城市风景氛围示意" fill sizes="(max-width: 760px) 100vw, 520px" unoptimized />
            <figcaption><small>JARDINS · KUNMING & UNITED STATES</small><span>更远的视野。<br /><b>更近的了解。</b></span><div className="home-about-locations"><span>昆明 <small>KUNMING</small></span><i aria-hidden="true">↔</i><span>美国 <small>UNITED STATES</small></span></div></figcaption>
          </figure>
          <div className="about-copy">
            <p className="eyebrow">ABOUT US</p>
            <h2 id="about-title" className="preserve-lines">
              {siteContent.about.title}
            </h2>
            <p className="section-description">{siteContent.about.description}</p>
            <div className="location-pair" aria-label="昆明与美国"><span>昆明 <small>KUNMING</small></span><i aria-hidden="true">↔</i><span>美国 <small>UNITED STATES</small></span></div>
            <p className="about-values">专业 · 诚信 · 贴心服务</p>
            <Link href="/contact" className="text-link">认识佳鼎，从一次沟通开始 →</Link>
          </div>
        </div>
      </section>
      <section id="stories" className="section container" aria-labelledby="stories-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">INDIVIDUAL JOURNEYS</p>
            <h2 id="stories-title">每一段经历，都有自己的路径。</h2>
          </div>
          <span className="quiet-label">案例筹备中</span>
        </div>
        <div className="case-grid">
          {siteContent.cases.map((item) => (
            <article className="case-card" key={item.number}>
              <span className="case-number" aria-hidden="true">
                {item.number}
              </span>
              <div>
                <span className="quiet-label">案例内容待更新</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="resource-section section-soft" aria-labelledby="resource-title">
        <div className="container resource-inner">
          <div>
            <p className="eyebrow">FIND YOUR STARTING POINT</p>
            <h2 id="resource-title">
              有一个方向，
              <br />
              就从这里开始。
            </h2>
            <p className="section-description">搜索项目名称、国家代码或关键词。</p>
          </div>
          <div className="resource-search">
            <SearchBox placeholder="试试 EB1A、NIW、加拿大…" />
            <p>
              也可以先看看{' '}
              <Link href="/faq" className="text-link">
                常见问题 <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="section container home-contact" aria-labelledby="contact-title">
        <p className="eyebrow">CONTACT JIADING</p>
        <h2 id="contact-title">把你的计划，和我们聊聊。</h2>
        <p className="section-description">微信交流初步想法，邮件沟通详细背景。佳鼎陪你梳理下一步。</p>
        <div className="hero-actions">
          <Link href="/contact" className="button button-primary">微信咨询 ↗</Link>
          <a href={`mailto:${siteContent.contactEmail}`} className="text-link">{siteContent.contactEmail} ↗</a>
        </div>
      </section>
      <p className="container home-image-note">配图为 AI 生成的生活与目的地氛围示意，不代表真实客户、团队或案例。</p>
    </div>
  );
}
