/** Case studies, blog posts, media articles and jobs, read on the server from the JSON files in content/. */
import { cache } from "react";
import localCases from "@/content/caseStudies.json";
import localJobs from "@/content/jobs.json";
import localMedia from "@/content/mediaArticles.json";
import localPosts from "@/content/blogPosts.json";
import type { CaseStudy } from "../data";
import type { ArticleDoc, CaseStudyDoc, JobDoc } from "./types";

type Listed<T> = Omit<T, "body">;
const withoutBody = <T extends { body: unknown }>(docs: readonly T[]): Listed<T>[] => docs.map(({ body: _, ...rest }) => rest);
const one = <T extends { slug: string }>(docs: readonly T[], slug: string) => docs.find((d) => d.slug === slug) ?? null;

/* case studies */
const cases = localCases as unknown as CaseStudyDoc[];

export const getCaseStudyList = cache(async (): Promise<Listed<CaseStudyDoc>[]> => withoutBody(cases));
export const getCaseStudy = cache(async (slug: string) => one(cases, slug));

/** The short form that lists and filters use. */
export const getCases = cache(async (): Promise<CaseStudy[]> =>
  (await getCaseStudyList()).map((c) => ({ slug: c.slug, title: c.listTitle, industry: c.industry, order: c.order })));

/* blog posts and media articles */
export type ArticleType = "blogPost" | "mediaArticle";
const articles = { blogPost: localPosts, mediaArticle: localMedia } as unknown as Record<ArticleType, ArticleDoc[]>;

export const getArticleList = cache(async (type: ArticleType): Promise<Listed<ArticleDoc>[]> => withoutBody(articles[type]));
export const getArticle = cache(async (type: ArticleType, slug: string) => one(articles[type], slug));

/* jobs */
const jobs = localJobs as unknown as JobDoc[];

export const getAllJobs = cache(async (): Promise<Listed<JobDoc>[]> => withoutBody(jobs));
export const getOpenJobs = async () => (await getAllJobs()).filter((j) => j.isOpen);
export const getJob = cache(async (slug: string) => one(jobs, slug));
