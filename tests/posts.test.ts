import { describe, expect, it } from "vitest";
import {
  countPostsByAuthor,
  createPost,
  getPostsByAuthor,
} from "../src/posts.js";
import type { Post } from "../src/posts.js";

describe("createPost", () => {
  it("creates a post with an id, copied tags, and timestamp", () => {
    const tags = ["testing", "typescript"];
    const post = createPost({
      title: "Test first",
      body: "Write a failing test before the implementation.",
      authorId: 7,
      tags,
    });

    expect(post).toMatchObject({
      title: "Test first",
      body: "Write a failing test before the implementation.",
      authorId: 7,
      tags: ["testing", "typescript"],
    });
    expect(post.id).toBeTypeOf("number");
    expect(post.createdAt).toBeDefined();
    expect(Number.isNaN(Date.parse(post.createdAt))).toBe(false);
    expect(post.tags).not.toBe(tags);
  });

  it("defaults tags to an empty array", () => {
    const post = createPost({
      title: "No tags",
      body: "A post without tags.",
      authorId: 2,
    });

    expect(post.tags).toEqual([]);
  });
});

describe("getPostsByAuthor", () => {
  const posts: Post[] = [
    {
      id: 1,
      title: "First",
      body: "By author 1",
      authorId: 1,
      tags: [],
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      id: 2,
      title: "Second",
      body: "By author 2",
      authorId: 2,
      tags: [],
      createdAt: "2026-01-02T00:00:00.000Z",
    },
    {
      id: 3,
      title: "Third",
      body: "Also by author 1",
      authorId: 1,
      tags: [],
      createdAt: "2026-01-03T00:00:00.000Z",
    },
  ];

  it("returns only posts by the requested author", () => {
    const authorPosts = getPostsByAuthor(posts, 1);

    expect(authorPosts).toHaveLength(2);
    expect(authorPosts).toContainEqual(expect.objectContaining({ id: 1 }));
    expect(authorPosts).toContainEqual(expect.objectContaining({ id: 3 }));
  });

  it("returns an empty array when the author has no posts", () => {
    expect(getPostsByAuthor(posts, 99)).toHaveLength(0);
  });
});

describe("countPostsByAuthor", () => {
  const posts: Post[] = [
    {
      id: 1,
      title: "First",
      body: "By author 1",
      authorId: 1,
      tags: [],
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      id: 2,
      title: "Second",
      body: "By author 2",
      authorId: 2,
      tags: [],
      createdAt: "2026-01-02T00:00:00.000Z",
    },
    {
      id: 3,
      title: "Third",
      body: "Also by author 1",
      authorId: 1,
      tags: [],
      createdAt: "2026-01-03T00:00:00.000Z",
    },
  ];

  it("counts posts by the requested author", () => {
    expect(countPostsByAuthor(posts, 1)).toBe(2);
    expect(countPostsByAuthor(posts, 1)).toBeGreaterThan(0);
  });

  it("returns zero when the author has no posts", () => {
    expect(countPostsByAuthor(posts, 99)).toBe(0);
  });
});
