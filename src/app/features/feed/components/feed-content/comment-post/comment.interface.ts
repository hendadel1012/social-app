export interface Comment {
  _id:            string;
  content:        string;
  image:          string;
  commentCreator: CommentCreator;
  post:           string;
  parentComment:  null;
  likes:          any[];
  createdAt:      Date;
  repliesCount:   number;
}

export interface CommentCreator {
  _id:      string;
  name:     string;
  username: string;
  photo:    string;
}
