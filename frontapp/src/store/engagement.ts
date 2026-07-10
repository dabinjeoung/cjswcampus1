import { createIdSetStore } from "./idSetStore";

export const likeStore = createIdSetStore("engagement:likes");
export const commentLikeStore = createIdSetStore("engagement:comment-likes");
export const blockStore = createIdSetStore("engagement:blocked-users");
