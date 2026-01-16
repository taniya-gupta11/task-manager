export const getBlogs = async () => {
  const res = await fetch("http://localhost:3001/blogs");
  return res.json();
};
