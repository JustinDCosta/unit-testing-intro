// describes the fields stored for each post.
export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
};

// requires the main post details while allowing tags to be omitted.
export type CreatePostInput = Pick<
  Post,
  "title" | "body" | "authorId"
> & {
  tags?: string[];
};

// assigns each new post an increasing id within this module.
let nextId = 1;

// creates a post with a new id, the current time, and empty tags by default.
export function createPost(input: CreatePostInput): Post {
  return {
    id: nextId++,
    title: input.title,
    body: input.body,
    authorId: input.authorId,
    tags: [...(input.tags ?? [])],
    createdAt: new Date().toISOString(),
  };
}

// returns only posts written by the requested author.
export function getPostsByAuthor(posts: Post[], authorId: number): Post[] {
  return posts.filter((post) => post.authorId === authorId);
}

// counts how many posts belong to the requested author.
export function countPostsByAuthor(posts: Post[], authorId: number): number {
  return posts.filter((post) => post.authorId === authorId).length;
}
