import Image from 'next/image';
import type { Project } from '@/lib/projects';
import styles from './ProductShowcase.module.css';

const features = [
  { title: '从今天的生活聊起', text: '工作累不累、最近看了什么、周末想去哪里。和 Alex 随便聊，不必先准备一段英语。' },
  { title: '卡住了，也能继续说', text: '不会说时用中文求助，问问英文怎么表达。对照文字、更正识别，再接着聊下去。' },
  { title: '把想说的内容练熟', text: '用自己的材料理解、跟读和背诵，逐步减少提示，从看着说到独立表达。' },
  { title: '听一听，也回看一下', text: '听 Alex 的语音回复，回看对话和材料练习记录，找到遗漏，再练一次。' },
];

const screenshots = [
  { src: '/images/works/liantule/conversation.jpg', width: 590, height: 1280, title: 'iPhone · 日常对话', text: '从自己的经历开始，听回复、继续追问。', alt: '练吐了 iPhone 对话界面，用户与 Alex 讨论下班后如何放松' },
  { src: '/images/works/liantule/material-practice.jpg', width: 590, height: 1280, title: 'iPhone · 材料带练', text: '选好范围和节奏，跟 Alex 一起练。', alt: '练吐了材料学习界面，可选择片段、背诵方式和每天练习时长' },
  { src: '/images/works/liantule/web-conversation.jpg', width: 1200, height: 900, title: 'Web · 浏览器陪练', text: '在电脑上开口，查看对话文字和语音回复。', alt: '练吐了 Web 语音陪练界面，展示与 Alex 的多轮示例对话' },
];

export function LiantuleDetail({ project }: { project: Project }) {
  return (
    <article className={styles.product}>
      <div className={styles.hero}>
        <header className={styles.intro}>
          <div className={styles.identity}>
            <Image src={project.icon!} width={56} height={56} alt="" className={styles.icon} />
            <div><h1>{project.name}</h1><p>AI 日常英语口语陪练</p></div>
          </div>
          <h2 className={styles.promise}>把想说的话，用英语聊出来。</h2>
          <p className={styles.summary}>学过英语，开口却还是卡住？和 Alex 从生活聊起。不会说时用中文问，得到帮助后继续聊；想练熟一段内容，也可以带上自己的材料。</p>
          <div className={styles.tags}><span>iPhone</span><span>Web</span><span>开发测试中</span></div>
          <nav className={styles.sectionLinks} aria-label="练吐了页面导航">
            <a href="#liantule-features">功能介绍 ↓</a><a href="#liantule-screenshots">界面截图 ↓</a><a href="#liantule-downloads">下载与体验 ↓</a>
          </nav>
          <p className={styles.note}>当前尚未公开上线，语音识别、接话体验与设备适配仍在持续打磨。</p>
        </header>
        <figure className={styles.demo}>
          <video controls playsInline preload="none" poster="/images/works/liantule/video-poster.jpg" width={1080} height={1920} aria-label="练吐了产品介绍视频，约 44 秒">
            <source src="/media/liantule/product-demo.mp4" type="video/mp4" />
            <track kind="captions" src="/media/liantule/product-demo.en.vtt" srcLang="en" label="English" />
            你的浏览器暂不支持视频播放。<a href="/media/liantule/product-demo.mp4" target="_blank" rel="noopener noreferrer">打开介绍视频</a>
          </video>
          <figcaption>44 秒了解练吐了 · 点击播放</figcaption>
        </figure>
      </div>

      <section id="liantule-features" className={styles.section} aria-labelledby="liantule-features-title">
        <h2 id="liantule-features-title">怎样陪你练英语</h2>
        <div className={styles.features}>{features.map(({ title, text }, index) => <div className={styles.feature} key={title}><span className={styles.number}>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
      </section>

      <section id="liantule-screenshots" className={styles.section} aria-labelledby="liantule-screenshots-title">
        <h2 id="liantule-screenshots-title">看看实际界面</h2>
        <div className={styles.screenshots}>{screenshots.map(({ src, width, height, title, text, alt }) => <figure key={src}>
          <a href={src} target="_blank" rel="noopener noreferrer" className={styles.screenshotLink} aria-label={`查看大图：${title}（新标签页）`}><Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 640px) 90vw, 33vw" /></a>
          <figcaption><h3>{title}</h3><p>{text}</p></figcaption>
        </figure>)}</div>
        <p className={styles.note}>开发版本界面，仅展示示例内容。视频与 iPhone 对话截图使用模拟用户语音和录制回放，不代表实时响应速度；不同版本的界面与功能可能有所差异。</p>
      </section>

      <section id="liantule-downloads" className={styles.section} aria-labelledby="liantule-downloads-title">
        <h2 id="liantule-downloads-title">下载与体验</h2>
        <div className={styles.downloads}>{['iPhone 下载', 'Web 体验'].map((label) => <div className={styles.download} key={label}><h3>{label}</h3><div className={styles.emptyLink} role="img" aria-label={`${label}链接暂未提供`} /></div>)}</div>
      </section>
    </article>
  );
}
