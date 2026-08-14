export type User = {
  id: string;
  username: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
};

export type Group = {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  creator_id: string;
  created_at: string;
};

export type Member = {
  user_id: string;
  group_id: string;
  role: "admin" | "member";
  joined_at: string;
};

export type Post = {
  id: string;
  group_id: string;
  author_id: string;
  content: string;
  image_url?: string;
  created_at: string;
};

export type Event = {
  id: string;
  group_id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  location?: string;
  created_by: string;
  created_at: string;
};

export type Comment = {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  created_at: string;
};

// Joined shapes used by UI components
export type PostWithAuthor = Post & {
  users: Pick<User, "id" | "full_name" | "avatar_url">;
};
