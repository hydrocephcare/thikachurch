import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectPlanner from "@/components/ProjectPlanner";
import { articles } from "@/lib/blogContent";
import { blogPosts } from "@/lib/blogData";
import { publicRoutes } from "@/lib/routes";
import OrderPage from "@/pages/OrderPage";
import redirectsFile from "../../public/_redirects?raw";

describe("guides", () => {
  it("has a body for every listed guide", () => {
    expect(blogPosts.filter((post) => !articles[post.slug]).map((post) => post.slug)).toEqual([]);
  });

  it("has no broken generated text", () => {
    const broken = Object.entries(articles).flatMap(([slug, article]) =>
      [article.intro, article.conclusion, ...article.sections.flatMap((section) => [...section.paragraphs, ...(section.bullets ?? [])])]
        .filter((text) => typeof text !== "string" || text.trim().length < 5 || /\n|\*\*|"bullets"/.test(text))
        .map((text) => `${slug}: ${text}`));
    expect(broken).toEqual([]);
  });
});

describe("addresses", () => {
  const paths = publicRoutes.map((route) => route.path);

  it("lists each page once", () => expect(new Set(paths).size).toBe(paths.length));

  it("redirects permanently, in one step, to real pages", () => {
    const redirects = redirectsFile.split(/\r?\n/).filter((line) => line && !line.startsWith("#")).map((line) => line.split(/\s+/));
    const sources = redirects.map(([source]) => source);
    expect(redirects.length).toBeGreaterThan(20);
    for (const [source, destination, status] of redirects) {
      expect(status, source).toBe("301");
      expect(paths, source).toContain(destination);
      expect(sources, source).not.toContain(destination);
      expect(paths.filter((path) => (source.endsWith("*") ? path.startsWith(source.slice(0, -1)) : path === source))).toEqual([]);
    }
  });
});

it("carries planner choices into the quote form", () => {
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Routes><Route path="/" element={<ProjectPlanner />} /><Route path="/order" element={<OrderPage />} /></Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
  fireEvent.click(screen.getByLabelText("Sell products online"));
  fireEvent.click(screen.getByLabelText("Product catalogue"));
  fireEvent.click(screen.getByText("Get a quote for this"));
  expect(screen.getByLabelText(/What do you need/)).toHaveValue("E-Commerce");
  expect(screen.getByLabelText(/Tell us about it/)).toHaveValue("Features I need: Product catalogue.");
});
