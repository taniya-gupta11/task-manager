import { useState } from "react";

type BlogCardProps = {
  title: string;
  content: string;
};

export const BlogCard = ({ title, content }: BlogCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="blog-card">
      <h2>{title}</h2>
      <p>{expanded ? content : content.slice(0, 100) + (content.length > 100 ? "..." : "")}</p>
      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
};
