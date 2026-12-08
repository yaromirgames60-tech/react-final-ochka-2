export type ArticleItem = {
  title: string;
  slug: string;
};

export type ArticlesAll = {
  articles: ArticleItem[];
};

export type RecordQueryParams = {
  accessToken: string | null;
  authorId: string | null;
};

export type UserSearch = {
  username?: string;
};

export type LoginResultData = {
  user: {
    email: string;
    token: string;
    username: string;
    bio: string | null;
    image: string | null;
  };
};

export type GetMeResultData = {
  username: string;
  role: "user" | "admin";
};

export type LoginMutationParams = {
  username: string;
  password: string;
};
