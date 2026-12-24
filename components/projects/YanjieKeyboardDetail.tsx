import Image from 'next/image';
import type { Project } from '@/lib/projects';
import styles from './ProductShowcase.module.css';

const features = [
  { title: '中文输入，英文就在旁边', text: '输入“学习”，比较 learn、study 等不同译法；输入英文时查看拼写、近义表达与常用搭配，也可以听发音。' },
  { title: '换一种说法，把意思说清楚', text: '精简赘语、比较用词、检查搭配。例如“进行讨论”可以简化为“讨论”，“减少压力”可以改为“减轻压力”。建议由你选择采用。' },
  { title: '收藏的词句，回到输入里', text: '把词语、短句和文章存进知识库。明确选择并授权后，让相关表达出现在候选栏，不必每次翻找资料。' },
  { title: '日常输入，保持自己的节奏', text: '中文拼音、中英混输、数字与标点放在一起。默认、英语学习、写作训练三种模式，按当前需要切换。' },
];
const screenshots = [
  { file: 'english.jpg', title: '英语学习', text: '比较译法、近义表达与发音。', alt: '言界输入法英语学习宣传图，真实键盘候选显示学习对应的英文译法' },
  { file: 'writing.jpg', title: '写作训练', text: '从这一句话开始，改善用词和搭配。', alt: '言界输入法写作训练宣传图，展示减少压力改为减轻压力的候选建议' },
  { file: 'library.jpg', title: '个人知识库', text: '个人资料与内置方法，分开整理。', alt: '言界输入法知识库截图，包含个人资料、精简表达、文采修饰和病句纠错' },
];
export function YanjieKeyboardDetail({ project }: { project: Project }) {
  return (
    <article className={styles.product}>
      <div className={styles.hero}>
        <header className={styles.intro}>
          <div className={styles.identity}><Image src={project.icon!} width={56} height={56} alt="" className={styles.icon} /><div><h1>{project.name}</h1><p>把想法写出来</p></div></div>
          <h2 className={styles.promise}>边打字边学英语，写出更好的表达。</h2>
          <p className={styles.summary}>打字时，AI 帮你找出搭配不当的词，精简绕口的句子。想用英语表达，还能在候选栏里比较不同译法。</p>
          <div className={styles.tags}><span>iPhone · 中国大陆及美国已上线</span><span>macOS · 开发测试中</span></div>
          <nav className={styles.sectionLinks} aria-label="言界输入法页面导航"><a href="#yanjie-features">功能介绍 ↓</a><a href="#yanjie-screenshots">界面截图 ↓</a><a href="#yanjie-downloads">下载与官网 ↓</a></nav>
          <p className={styles.note}>基础输入免费。iPhone 英语学习与写作训练提供 App 内 7 天体验，无需先订阅，到期不自动扣费；继续使用可选择 Pro。Mac 版为独立产品。</p>
        </header>
        <figure className={`${styles.demo} ${styles.heroImage}`}><Image src="/images/works/yanjie-keyboard/english.jpg" alt="言界输入法：中文输入，英文就在旁边" width={660} height={1434} priority sizes="(max-width: 640px) 290px, 290px" /><figcaption>iPhone 版 · 英语学习模式</figcaption></figure>
      </div>
      <section id="yanjie-features" className={styles.section} aria-labelledby="yanjie-features-title"><h2 id="yanjie-features-title">让输入，也成为学习和表达的练习</h2><div className={styles.features}>{features.map(({ title, text }, index) => <div className={styles.feature} key={title}><span className={styles.number}>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
      <section id="yanjie-screenshots" className={styles.section} aria-labelledby="yanjie-screenshots-title"><h2 id="yanjie-screenshots-title">看看实际界面</h2><div className={`${styles.screenshots} ${styles.portraitGallery}`}>{screenshots.map(({ file, title, text, alt }) => <figure key={file}><a href={`/images/works/yanjie-keyboard/${file}`} target="_blank" rel="noopener noreferrer" className={styles.screenshotLink} aria-label={`查看大图：${title}（新标签页）`}><Image src={`/images/works/yanjie-keyboard/${file}`} width={660} height={1434} alt={alt} sizes="(max-width: 640px) 50vw, 33vw" /></a><figcaption><h3>{title}</h3><p>{text}</p></figcaption></figure>)}</div><p className={styles.note}>iPhone 正式版本宣传截图，键盘部分为实际界面。点击图片可在新标签页查看大图。</p></section>
      <section className={styles.section} aria-labelledby="yanjie-mac-title"><h2 id="yanjie-mac-title">在 Mac 上，接着表达</h2><div className={styles.desktopShowcase}><div><h3>候选栏里，比较中文与英文</h3><p>Mac 原生输入法支持中文拼音、中英混输、英语学习和写作建议。逐词选准中文后，仍可比较对应的英文表达。</p><p>Mac 版仍在开发测试中，功能与 iPhone 版有所不同。两端资料不自动同步，iPhone 的 Pro 订阅不包含 Mac 版。</p></div><a href="/images/works/yanjie-keyboard/mac-candidates.png" target="_blank" rel="noopener noreferrer" aria-label="查看 Mac 候选栏大图（新标签页）"><Image src="/images/works/yanjie-keyboard/mac-candidates.png" width={1384} height={760} alt="言界 Mac 候选栏，已确认你字，当前好字旁显示 hello 和 hi 译法" sizes="(max-width: 640px) 90vw, 55vw" /></a></div></section>
      <section id="yanjie-downloads" className={styles.section} aria-labelledby="yanjie-downloads-title"><h2 id="yanjie-downloads-title">下载与官网</h2><div className={styles.downloads}><div className={styles.download}><h3>iPhone 下载</h3><a className={styles.downloadLink} href="https://apps.apple.com/cn/app/id6839102586" target="_blank" rel="noopener noreferrer">App Store（中国大陆）↗</a> <a className={styles.downloadLink} href="https://apps.apple.com/us/app/id6839102586" target="_blank" rel="noopener noreferrer">App Store（美国）↗</a><p className={styles.note}>iOS 17 及以上。</p></div><div className={styles.download}><h3>Mac 下载</h3><div className={styles.emptyLink} role="img" aria-label="Mac 下载链接暂未提供" /><p className={styles.note}>开发测试中，暂未公开提供安装包。</p></div></div><div className={styles.resourceLinks}><a href={project.publicUrl} target="_blank" rel="noopener noreferrer">产品官网 ↗</a><a href="/yanjie/support" target="_blank" rel="noopener noreferrer">使用帮助 ↗</a><a href="/yanjie/privacy" target="_blank" rel="noopener noreferrer">隐私政策 ↗</a></div><p className={styles.note}>日常输入正文不上传，不自动读取剪贴板。朗读与键盘访问已授权个人资料需要完全访问；个人资料保存在本机，换机前请导出备份。</p></section>
    </article>
  );
}
