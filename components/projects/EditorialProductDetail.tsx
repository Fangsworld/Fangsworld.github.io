import Image from 'next/image';
import type { Project } from '@/lib/projects';
import styles from './ProductShowcase.module.css';

type Shot = { file: string; width: number; height: number; title: string; text: string; alt: string };
const products = {
  'maze-english': {
    subtitle: '阅读、词汇与原声跟读',
    promise: '用感兴趣的内容，把英语学进去。',
    summary: '读英文遇到难句，可以请 Mac 版 AI 助手结合原文讲解，再跟着原声逐句练习。讲解功能尚在测试，需先下载本地模型。',
    tags: ['Web', 'iPhone', 'macOS'],
    note: '网页版可直接访问；iPhone 和 Mac 客户端仍在持续迭代，两端功能可能有所不同。',
    features: [
      { title: '先找一篇真正想读的内容', text: '从英文文章、访谈与讲座进入。围绕自己关心的话题，在理解内容的过程中接触新的表达。' },
      { title: '读到哪里，就在哪里查词', text: '查看单词释义、音标与例句，也可以选中句子查看翻译，理解后接着读。' },
      { title: '把生词留下，之后再回来', text: '遇到想记住的单词，加入自己的词库。通过复习和练习，再次接触读过的词。' },
      { title: '跟着原声，把表达说出来', text: '对照字幕理解内容，逐句听、逐句跟读，从读懂的表达练到自己开口。' },
    ],
    folder: 'maze-english',
    hero: { file: 'iphone-content.jpg', width: 590, height: 1280, alt: '迷宫英语 iPhone 内容列表，展示阅读与跟读示例材料' },
    shots: [
      { file: 'iphone-content.jpg', width: 590, height: 1280, title: 'iPhone · 内容入口', text: '文章与跟读材料，从内容开始学习。', alt: '迷宫英语 iPhone 内容列表，展示不同难度的英文学习材料' },
      { file: 'word-panel.png', width: 752, height: 488, title: 'Mac · 随文查词', text: '查看释义和例句，收藏想复习的词。', alt: '迷宫英语单词面板，展示 context 的音标、释义、例句和添加生词按钮' },
      { file: 'mac-content.jpg', width: 1400, height: 815, title: 'Mac · 内容列表', text: '访谈与讲座，选择自己关心的话题。', alt: '迷宫英语 Mac 内容列表局部，展示访谈、讲座与跟读材料' },
    ] satisfies Shot[],
  },
  yanjie: {
    subtitle: '个人文风与写作工作台',
    promise: '把素材、思考和自己的表达，放进写作里。',
    summary: '把写作原则和喜欢的范例放在手边。让 AI 提出修改建议，对照原文逐处取舍，保留自己的语气。',
    tags: ['macOS', '开发迭代中'],
    note: '当前展示 Mac 版本。写作助手等模型功能需要配置可用服务，建议和修改由你决定是否采用。',
    features: [
      { title: '写的时候，专注这一篇', text: '在编辑器里写作，随时打开排版预览。通过侧栏查找草稿和已发布文章，继续之前的思路。' },
      { title: '素材就在文章旁边', text: '围绕项目整理文章与卡片，打开素材台取用相关内容，连接零散的想法。' },
      { title: '写作标准，自己来定', text: '把写作原则、风格指纹、正反例和检查清单放进工作区，让创作有自己持续积累的参照。' },
      { title: '修改看得见，判断留给自己', text: '使用规则修订和写作助手辅助打磨，通过修订对照查看变化，再决定保留怎样的说法。' },
    ],
    folder: 'yanjie-writing',
    hero: { file: 'editor.jpg', width: 1400, height: 916, alt: '言界写作 Mac 编辑器，展示已公开文章如何学习写作' },
    shots: [
      { file: 'editor.jpg', width: 1400, height: 916, title: '文章编辑', text: '草稿、已发布文章与写作规范放在同一个工作区。', alt: '言界写作编辑界面，左侧为公开文章和写作工具导航' },
      { file: 'preview.jpg', width: 1400, height: 916, title: '编辑与预览', text: '一边写，一边查看文章排版。', alt: '言界写作分栏预览界面，编辑内容与文章预览同时展示' },
      { file: 'materials.jpg', width: 1400, height: 916, title: '项目素材台', text: '在文章旁展开卡片、联想与组合入口。', alt: '言界写作素材台界面，展示文章和右侧素材面板' },
    ] satisfies Shot[],
  },
};

export function EditorialProductDetail({ project }: { project: Project }) {
  const isWriting = project.slug === 'yanjie';
  const content = isWriting ? products.yanjie : products['maze-english'];
  const prefix = isWriting ? 'writing' : 'maze';
  const heroSrc = `/images/works/${content.folder}/${content.hero.file}`;
  return (
    <article className={styles.product}>
      <div className={`${styles.hero} ${isWriting ? styles.landscapeHero : ''}`}>
        <header className={styles.intro}>
          <div className={styles.identity}><Image src={project.icon!} width={56} height={56} alt="" className={styles.icon} /><div><h1>{project.name}</h1><p>{content.subtitle}</p></div></div>
          <h2 className={styles.promise}>{content.promise}</h2><p className={styles.summary}>{content.summary}</p>
          <div className={styles.tags}>{content.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <nav className={styles.sectionLinks} aria-label={`${project.name}页面导航`}><a href={`#${prefix}-features`}>功能介绍 ↓</a><a href={`#${prefix}-screenshots`}>界面截图 ↓</a><a href={`#${prefix}-downloads`}>下载与体验 ↓</a></nav>
          <p className={styles.note}>{content.note}</p>
        </header>
        <figure className={`${styles.demo} ${styles.heroImage}`}><a href={heroSrc} target="_blank" rel="noopener noreferrer" aria-label={`查看${project.name}界面大图（新标签页）`}><Image src={heroSrc} width={content.hero.width} height={content.hero.height} alt={content.hero.alt} priority sizes={isWriting ? '(max-width: 640px) 90vw, 55vw' : '290px'} /></a><figcaption>{isWriting ? 'Mac 版 · 文章编辑工作区' : 'iPhone 版 · 内容入口'}</figcaption></figure>
      </div>
      <section id={`${prefix}-features`} className={styles.section} aria-labelledby={`${prefix}-features-title`}><h2 id={`${prefix}-features-title`}>{isWriting ? '围绕自己的方式写作' : '从读懂，到记住和说出来'}</h2><div className={styles.features}>{content.features.map(({ title, text }, index) => <div className={styles.feature} key={title}><span className={styles.number}>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
      <section id={`${prefix}-screenshots`} className={styles.section} aria-labelledby={`${prefix}-screenshots-title`}><h2 id={`${prefix}-screenshots-title`}>看看实际界面</h2><div className={`${styles.screenshots} ${isWriting ? styles.landscapeGallery : ''}`}>{content.shots.map(({ file, width, height, title, text, alt }) => <figure key={file}><a href={`/images/works/${content.folder}/${file}`} target="_blank" rel="noopener noreferrer" className={styles.screenshotLink} aria-label={`查看大图：${title}（新标签页）`}><Image src={`/images/works/${content.folder}/${file}`} width={width} height={height} alt={alt} sizes="(max-width: 640px) 90vw, 50vw" /></a><figcaption><h3>{title}</h3><p>{text}</p></figcaption></figure>)}</div><p className={styles.note}>{isWriting ? '截图使用本人已公开文章《如何学习写作？》，未展示未发布草稿；素材台展示未关联卡片时的界面。' : '截图展示示例学习材料与查词界面，Mac 内容列表为局部截图。不同平台和版本的界面细节可能有所不同。'}点击图片可在新标签页查看大图。</p></section>
      <section id={`${prefix}-downloads`} className={styles.section} aria-labelledby={`${prefix}-downloads-title`}><h2 id={`${prefix}-downloads-title`}>下载与体验</h2>
        {!isWriting && <div className={styles.webEntry}><h3>Web 版</h3><a className={styles.downloadLink} href={project.publicUrl} target="_blank" rel="noopener noreferrer">打开迷宫英语网页版 ↗</a></div>}
        <div className={styles.downloads}>
          {!isWriting && <div className={styles.download}><h3>iPhone 下载</h3><a className={styles.downloadLink} href="https://apps.apple.com/us/app/id6793033100" target="_blank" rel="noopener noreferrer">App Store（美国）↗</a></div>}
          <div className={styles.download}><h3>Mac 下载</h3><div className={styles.emptyLink} role="img" aria-label="Mac 下载链接暂未提供" /><p className={styles.note}>下载链接准备中。</p></div>
        </div>
      </section>
    </article>
  );
}
