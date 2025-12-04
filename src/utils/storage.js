// Small helper wrapper around localStorage for tokens, user and posts
export const TOKEN_KEY = "token";
export const USER_KEY = "user";
export const MY_POSTS_KEY = "myPosts";

export function saveToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch (err) {
    console.error("saveToken error", err);
  }
}

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch (err) {
    console.error("getToken error", err);
    return null;
  }
}

export function removeToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch (err) {
    console.error("removeToken error", err);
  }
}

export function saveUser(user) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (err) {
    console.error("saveUser error", err);
  }
}

export function getUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.error("getUser error", err);
    return null;
  }
}

export function removeUser() {
  try {
    localStorage.removeItem(USER_KEY);
  } catch (err) {
    console.error("removeUser error", err);
  }
}

export function saveMyPosts(posts) {
  try {
    localStorage.setItem(MY_POSTS_KEY, JSON.stringify(posts));
  } catch (err) {
    console.error("saveMyPosts error", err);
  }
}

export function getMyPosts() {
  try {
    const raw = localStorage.getItem(MY_POSTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("getMyPosts error", err);
    return [];
  }
}

export function removeMyPosts() {
  try {
    localStorage.removeItem(MY_POSTS_KEY);
  } catch (err) {
    console.error("removeMyPosts error", err);
  }
}

export function clearAllStorage() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(MY_POSTS_KEY);
  } catch (err) {
    console.error("clearAllStorage error", err);
  }
}
