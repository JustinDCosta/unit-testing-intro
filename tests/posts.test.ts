import { describe, expect, it } from "vitest";
import { countPostsByAuthor, createPost, getPostsByAuthor } from "../src/posts";
import type { Post } from "../src/posts";

// group the main behaviors for creating, filtering, and counting posts.
describe("posts functions", () => {
  // use a small set of posts to check author-specific results.
  const posts: Post[] = [
    {
      id: 1,
      title: "first post",
      body: "first body",
      authorId: 1,
      tags: [],
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      id: 2,
      title: "second post",
      body: "second body",
      authorId: 2,
      tags: [],
      createdAt: "2026-01-02T00:00:00.000Z",
    },
    {
      id: 3,
      title: "third post",
      body: "third body",
      authorId: 1,
      tags: [],
      createdAt: "2026-01-03T00:00:00.000Z",
    },
  ];

  it("creates a post with the provided details", () => {
    // omitted tags default to an empty array.
    const newPost = createPost({
      title: "new post",
      body: "post body",
      authorId: 1,
    });

    expect(newPost).toMatchObject({
      title: "new post",
      body: "post body",
      authorId: 1,
      tags: [],
    });
    expect(newPost.id).toBeTypeOf("number");
    expect(new Date(newPost.createdAt).toISOString()).toBe(newPost.createdAt);
  });

  it("returns only posts by the selected author", () => {
    // posts from other authors should not appear in the result.
    expect(getPostsByAuthor(posts, 1)).toEqual([posts[0], posts[2]]);
  });

  it("counts posts by the selected author", () => {
    // count both matching posts and exclude the other author's post.
    expect(countPostsByAuthor(posts, 1)).toBe(2);
  });
});
