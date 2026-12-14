import Image from 'next/image';
import type { Project } from '@/lib/projects';
import styles from './ProductShowcase.module.css';

const features = [
  { title: '想到一句，就先记一句', text: '一个念头、随手的观察，或者还没想清楚的一段话。直接写下来，不必先起标题、找文件夹。' },
  { title: '照片和声音，也一起留下', text: '拍下眼前的东西，或录下一段声音。和文字放在一起，回看时还能找到当时的场景。' },
  { title: '手机记下，电脑接着写', text: '用手机闪念扫描网页二维码，确认连接。在已连接的浏览器里查看、编辑，手机与网页自动同步。' },
  { title: '以后找回来，再补上几句', text: '搜索记录，打开详情继续编辑，查看大图、播放录音。误删的内容，也能从最近删除里找回来。' },
];
const screenshots = [
  { file: 'iphone-notes.jpg', width: 660, height: 1434, title: 'iPhone · 随手记录', text: '短句和长一点的想法，都可以先留下。', alt: '闪念 iPhone 主界面，展示示例笔记、搜索栏、文字照片和录音入口' },
  { file: 'iphone-photo.jpg', width: 590, height: 1280, title: 'iPhone · 图文放在一起', text: '保留文字，也保留当时看到的画面。', alt: '闪念 iPhone 图文记录界面，展示示例文字与照片' },
  { file: 'web-audio.jpg', width: 1280, height: 720, title: 'Web · 回看和编辑', text: '在电脑上查看详情、播放录音、继续修改。', alt: '闪念 Web 内容详情，展示示例文字、录音播放器和编辑入口' },
];

export function ShannianDetail({ project }: { project: Project }) {
  return (
    <article className={styles.product}>
      <div className={styles.hero}>
        <header className={styles.intro}>
          <div className={styles.identity}><Image src={project.icon!} width={56} height={56} alt="" className={styles.icon} /><div><h1>{project.name}</h1><p>文字、照片、语音，随手记下</p></div></div>
          <h2 className={styles.promise}>想到什么，就记什么。</h2>
          <p className={styles.summary}>一句话、一张照片、一段声音。先把念头留下，慢慢整理也不迟。手机上随手记，在电脑上接着写，让一闪而过的想法有地方可回。</p>
          <div className={styles.tags}><span>iPhone</span><span>Web</span><span>基础记录与同步免费</span></div>
          <nav className={styles.sectionLinks} aria-label="闪念页面导航"><a href="#shannian-features">功能介绍 ↓</a><a href="#shannian-screenshots">界面截图 ↓</a><a href="#shannian-downloads">下载与体验 ↓</a></nav>
          <p className={styles.note}>网页版通过手机扫码确认连接。浏览器连接权限可以在手机中管理。</p>
        </header>
        <figure className={`${styles.demo} ${styles.heroImage}`}><Image src="/images/works/shannian/iphone-notes.jpg" width={660} height={1434} alt="闪念手机界面，随手留下生活观察与想法" priority sizes="(max-width: 640px) 260px, 290px" /><figcaption>iPhone 版 · 想到，先记下来</figcaption></figure>
      </div>
      <section id="shannian-features" className={styles.section} aria-labelledby="shannian-features-title"><h2 id="shannian-features-title">留住念头，再慢慢展开</h2><div className={styles.features}>{features.map(({ title, text }, index) => <div className={styles.feature} key={title}><span className={styles.number}>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
      <section id="shannian-screenshots" className={styles.section} aria-labelledby="shannian-screenshots-title"><h2 id="shannian-screenshots-title">看看实际界面</h2><div className={styles.screenshots}>{screenshots.map(({ file, width, height, title, text, alt }) => <figure key={file}><a href={`/images/works/shannian/${file}`} target="_blank" rel="noopener noreferrer" className={styles.screenshotLink} aria-label={`查看大图：${title}（新标签页）`}><Image src={`/images/works/shannian/${file}`} width={width} height={height} alt={alt} sizes="(max-width: 640px) 90vw, 33vw" /></a><figcaption><h3>{title}</h3><p>{text}</p></figcaption></figure>)}</div><p className={styles.note}>截图展示示例记录，不同版本的界面细节可能有所变化。点击图片可在新标签页查看大图。</p></section>
      <section className={styles.section} aria-labelledby="shannian-connect-title"><h2 id="shannian-connect-title">换台设备，接着记</h2><div className={styles.features}><div className={styles.feature}><span className={styles.number}>01</span><div><h3>打开网页，用手机扫码</h3><p>进入闪念网页版，在手机闪念中扫描页面二维码，并确认连接。</p></div></div><div className={styles.feature}><span className={styles.number}>02</span><div><h3>查看、编辑，自动同步</h3><p>在已连接的电脑上继续整理文字、查看照片和播放录音。修改会自动同步，浏览器连接可在手机中取消。</p></div></div></div></section>
      <section id="shannian-downloads" className={styles.section} aria-labelledby="shannian-downloads-title"><h2 id="shannian-downloads-title">下载与体验</h2><div className={styles.downloads}><div className={styles.download}><h3>iPhone 下载</h3><a className={styles.downloadLink} href="https://apps.apple.com/us/app/id6841005981" target="_blank" rel="noopener noreferrer">前往 App Store ↗</a><p className={styles.note}>海外商店入口，具体可用地区以 App Store 页面为准。</p></div><div className={styles.download}><h3>Web 版</h3><a className={styles.downloadLink} href={project.publicUrl} target="_blank" rel="noopener noreferrer">打开闪念网页版 ↗</a><p className={styles.note}>用手机闪念扫码确认连接后使用。</p></div></div><div className={styles.resourceLinks}><a href="https://shannian.yuwenpingye.com/support" target="_blank" rel="noopener noreferrer">使用帮助 ↗</a><a href="https://shannian.yuwenpingye.com/privacy" target="_blank" rel="noopener noreferrer">隐私政策 ↗</a></div><p className={styles.note}>基础记录与同步免费。可选 Pro 提供导出与写作辅助等增值功能；写作辅助需要自行配置可用服务，具体权益与价格以 App 内显示为准。</p></section>
    </article>
  );
}
