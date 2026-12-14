import { isExternalWebsite } from '@/lib/external-links';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BackButton } from '@/components/layout/BackButton';
import { projects } from '@/lib/projects';
import styles from '../projects.module.css';
import { LiantuleDetail } from '@/components/projects/LiantuleDetail';
import { YanjieKeyboardDetail } from '@/components/projects/YanjieKeyboardDetail';
import { ShannianDetail } from '@/components/projects/ShannianDetail';
import { EditorialProductDetail } from '@/components/projects/EditorialProductDetail';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.description, `/projects/${project.slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className={styles.page}>
      <BackButton className={styles.backLink} fallback="/projects" label="返回作品" />
      {project.slug === 'liantule' ? <LiantuleDetail project={project} /> : project.slug === 'note-keyboard' ? <YanjieKeyboardDetail project={project} /> : project.slug === 'shannian' ? <ShannianDetail project={project} /> : ['maze-english', 'yanjie'].includes(project.slug) ? <EditorialProductDetail project={project} /> : (
      <article className={styles.detail}>
        <header className={styles.heading}>
          {project.icon && <Image className={styles.detailIcon} src={project.icon} width={80} height={80} alt="" />}
          <p className={styles.label}>{project.platform} · 作品介绍</p>
          <h1>{project.name}</h1>
          <p>{project.overview ?? project.description}</p>
        </header>
        <h2>主要功能</h2>
        <ul>
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        {project.publicUrl ? (
          <p className={styles.related}><a href={project.publicUrl} target="_blank" rel="noopener noreferrer">打开网站</a></p>
        ) : (
          <p className={styles.availability}>暂无公开体验入口。</p>
        )}
        {process.env.NODE_ENV === 'development' && project.localUrl && (
          <p className={styles.localPreview}>
            <a href={project.localUrl} target="_blank" rel="noopener noreferrer">本机预览</a> · 需先启动本机服务
          </p>
        )}
        {project.links && (
          <div className={styles.related}>
            {project.links.map(({ label, href }) => <Link href={href} key={href} target={isExternalWebsite(href) ? '_blank' : undefined} rel={isExternalWebsite(href) ? 'noopener noreferrer' : undefined}>{label}</Link>)}
          </div>
        )}
      </article>
      )}
    </div>
  );
}
