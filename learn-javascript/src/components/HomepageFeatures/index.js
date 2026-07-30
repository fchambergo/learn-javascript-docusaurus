import * as React from "react";
import styles from "./styles.module.css";
import clsx from "clsx";
import { Accordion } from "radix-ui";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import articlesData from "./articles.json";

const ArticleList = articlesData.articles;

function Article({ id, title, description, link }) {
  return (
    <Accordion.Item className={styles.AccordionItem} value={`item-${id}`}>
      <AccordionTrigger>{title}</AccordionTrigger>
      <AccordionContent>
        <p>{description}</p>
        <a href={link}>Read article</a>
      </AccordionContent>
    </Accordion.Item>
  );
}

const AccordionTrigger = React.forwardRef(function AccordionTrigger(
  { children, className, ...props },
  forwardedRef,
) {
  return (
    <Accordion.Header className={styles.AccordionHeader}>
      <Accordion.Trigger
        className={clsx(styles.AccordionTrigger, className)}
        {...props}
        ref={forwardedRef}
      >
        {children}
        <ChevronDownIcon className={styles.AccordionChevron} aria-hidden />
      </Accordion.Trigger>
    </Accordion.Header>
  );
});

const AccordionContent = React.forwardRef(function AccordionContent(
  { children, className, ...props },
  forwardedRef,
) {
  return (
    <Accordion.Content
      className={clsx(styles.AccordionContent, className)}
      {...props}
      ref={forwardedRef}
    >
      <div className={styles.AccordionContentText}>{children}</div>
    </Accordion.Content>
  );
});

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <Accordion.Root
            className={styles.AccordionRoot}
            type="single"
            defaultValue="item-1"
            collapsible
          >
            {ArticleList.map((props, idx) => (
              <Article key={idx} {...props} />
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );


}
