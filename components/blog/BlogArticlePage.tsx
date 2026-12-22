import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HostingerLink } from "@/components/ui/HostingerLink";
import { HostingerOffer } from "@/components/ui/HostingerOffer";
import { getBlogPosts, type BlogBlock, type LocalizedBlogPost } from "@/content/blog";
import { blogLabels } from "@/content/blog-editorial";
import type { Dictionary } from "@/content/i18n/types";
import { isHostingerPartnerUrl } from "@/content/partners";
import { localeSettings, type Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/routes";
import { BlogCard } from "./BlogCard";
import { BlogShare } from "./BlogShare";
import { MaintenanceCalculator } from "./MaintenanceCalculator";
import styles from "./Blog.module.css";

export function BlogArticlePage({ post, copy, locale, url }: { post: LocalizedBlogPost; copy: Dictionary["blog"]; locale: Locale; url: string }) {
  const labels = blogLabels[locale];
  const finalCta = post.cta ?? copy.cta;
  const sources = post.sources.filter((source) => !isHostingerPartnerUrl(source.href));

  return (
    <>
      <article>
        <header className={`${styles.intro} ${styles.articleIntro}`}>
          <div className={styles.introMedia} data-hero-artwork aria-hidden="true">
            <Image
              src={post.heroBackground.image}
              alt=""
              width={post.heroBackground.width}
              height={post.heroBackground.height}
              priority
              unoptimized={post.imageType === "image/svg+xml"}
              sizes="100vw"
              style={{ objectPosition: post.heroBackground.position ?? "center" }}
            />
          </div>
          <Container className={styles.introContent}>
            <Link href={localizedPath("blog", locale)} className="inline-flex min-h-11 items-center py-2 text-small underline underline-offset-4 focus-visible:outline-accent">← {labels.back}</Link>
            <p className="mt-6 text-small font-semibold text-accent">{post.topic}</p>
            <h1 className="mt-4 text-balance text-display font-semibold">{post.title}</h1>
            <p className="mt-5 text-pretty text-inverse/85">{post.description}</p>
            <p className="mt-6 text-small">{labels.authorPrefix}: {labels.author} · {labels.publisher} · <time dateTime={post.publishedOn}>{new Intl.DateTimeFormat(localeSettings[locale].dateTime, { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.publishedOn))}</time> · {post.readTimeMinutes} {copy.readTime}</p>
            {post.updatedOn !== post.publishedOn && (
              <p className="mt-2 text-small">{labels.updated}: <time dateTime={post.updatedOn}>{new Intl.DateTimeFormat(localeSettings[locale].dateTime, { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.updatedOn))}</time></p>
            )}
          </Container>
        </header>
        <Container className={styles.reading}>
          <aside className={styles.articleTools}>
            <nav className={styles.toc} aria-label={labels.contents}>
              <p className="mb-3 font-semibold text-brand">{labels.contents}</p>
              {post.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>{section.heading}</a>)}
            </nav>
            <BlogShare url={url} title={post.title} labels={labels.share} />
          </aside>
          <div className={styles.body}>
            <aside className={styles.answer} aria-label={labels.answer}><h2 className="text-subheading font-semibold">{labels.answer}</h2><p>{post.answer}</p></aside>
            <figure className={styles.figure}>
              <div className={styles.image}><Image src={post.image} alt={post.coverAlt} width={post.width} height={post.height} unoptimized={post.imageType === "image/svg+xml"} sizes="(max-width: 767px) 100vw, 65vw" /></div>
              <figcaption>{post.caption}</figcaption>
            </figure>
            {post.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index + 1}`}>
                <h2 className="text-heading font-semibold text-ink">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-muted">{paragraph}</p>)}
                {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
                {section.blocks?.map((block, blockIndex) => <BlogBlockRenderer key={`${section.heading}-${blockIndex}`} block={block} locale={locale} />)}
                {section.media?.map((media) => (
                  <figure key={media.image} className={styles.figure}>
                    <div className={styles.image}><Image src={media.image} alt={media.alt} width={media.width} height={media.height} unoptimized={post.imageType === "image/svg+xml"} sizes="(max-width: 767px) 100vw, 65vw" loading="eager" /></div>
                    <figcaption>{media.caption}</figcaption>
                  </figure>
                ))}
              </section>
            ))}
            <section className={styles.sources}><h2 className="text-subheading font-semibold">{labels.sources}</h2><ul>{sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul></section>
            <section><h2 className="text-heading font-semibold">{finalCta.title}</h2><p className="text-muted">{finalCta.description}</p><div className="mt-6 flex flex-wrap gap-3"><Button href={localizedPath("contact", locale)}>{finalCta.label}</Button>{post.cta?.secondaryHref && post.cta.secondaryLabel ? <Button href={post.cta.secondaryHref} variant="secondary">{post.cta.secondaryLabel}</Button> : null}</div></section>
          </div>
        </Container>
      </article>
      <section className={styles.related}><Container><h2 className="mb-8 text-heading font-semibold">{labels.related}</h2><div className={styles.grid}>{getBlogPosts(locale).filter((item) => item.id !== post.id).map((item) => <BlogCard key={item.id} post={item} locale={locale} copy={copy} />)}</div></Container></section>
    </>
  );
}

function BlogBlockRenderer({ block, locale }: { block: BlogBlock; locale: Locale }) {
  switch (block.type) {
    case "maintenanceCalculator":
      return <MaintenanceCalculator locale={locale} />;
    case "table":
      return (
        <figure className={styles.responsiveTable}>
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          <table>
            <thead>
              <tr>{block.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${row[0]}-${rowIndex}`}>
                  {row.map((cell, cellIndex) => cellIndex === 0
                    ? <th key={cellIndex} scope="row" data-label={block.columns[cellIndex]}>{cell}</th>
                    : <td key={cellIndex} data-label={block.columns[cellIndex]}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
    case "subsections":
      return (
        <div className={styles.subsections}>
          {block.items.map((item) => (
            <article key={item.heading} className={styles.subsection}>
              <h3>{item.heading}</h3>
              {item.paragraphs.map((paragraph) => <p key={paragraph} className="text-muted">{paragraph}</p>)}
              {item.list ? <ul>{item.list.map((entry) => <li key={entry}>{entry}</li>)}</ul> : null}
            </article>
          ))}
        </div>
      );
    case "cards":
      return (
        <div className={styles.articleCards}>
          {block.items.map((item) => (
            <article key={item.title} className={styles.articleCard}>
              {item.eyebrow ? <p className={styles.cardEyebrow}>{item.eyebrow}</p> : null}
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.list ? <ul>{item.list.map((entry) => <li key={entry}>{entry}</li>)}</ul> : null}
            </article>
          ))}
        </div>
      );
    case "metrics":
      return (
        <div className={styles.metricGrid}>
          {block.items.map((item) => (
            <article key={item.label} className={styles.metricCard}>
              <p className={styles.metricLabel}>{item.label}</p>
              <h3>{item.title}</h3>
              <p className={styles.metricValue}>{item.value}</p>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      );
    case "verdict":
      return (
        <aside className={styles.verdict} aria-label={block.title}>
          <p className={styles.verdictLabel}>{block.title}</p>
          <p className={styles.verdictStatement}>{block.statement}</p>
          <p className={styles.verdictNote}>{block.note}</p>
        </aside>
      );
    case "flow":
      return (
        <ol className={styles.flow}>
          {block.items.map((item, index) => (
            <li key={item.label} className={styles.flowItem}>
              <span className={styles.flowNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.flowLabel}>{item.label}</span>
              <strong>{item.title}</strong>
            </li>
          ))}
        </ol>
      );
    case "comparison":
      return (
        <div className={styles.comparison}>
          {block.items.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <ul>{item.list.map((entry) => <li key={entry}>{entry}</li>)}</ul>
            </article>
          ))}
        </div>
      );
    case "checklist":
      return <ul className={styles.checklist}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "faq":
      return (
        <div className={styles.faqBlock}>
          {block.items.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary><h3>{item.question}</h3></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      );
    case "linkList": {
      const links = block.items.filter((item) => !isHostingerPartnerUrl(item.href));
      const hasPartnerOffer = links.length !== block.items.length;

      return (
        <>
          {links.length > 0 && (
            <nav className={styles.contextLinks} aria-label={block.title}>
              <p>{block.title}</p>
              <ul>
                {links.map((item) => (
                  <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
          )}
          {hasPartnerOffer && <HostingerOffer locale={locale} placement="blog" />}
        </>
      );
    }
    case "cta":
      return (
        <aside className={styles.inlineCta}>
          <h3>{block.title}</h3>
          <p>{block.body}</p>
          {isHostingerPartnerUrl(block.href) ? (
            <HostingerLink locale={locale} placement="blog" href={block.href}>
              {block.label}
            </HostingerLink>
          ) : (
            <Button href={block.href} variant="secondary">{block.label}</Button>
          )}
        </aside>
      );
  }
}
