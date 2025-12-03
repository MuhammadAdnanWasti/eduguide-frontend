import React from "react";
import { Link, useLoaderData, useParams } from "react-router";
// import { useLoaderData, useParams, Link } from "react-router-dom";

const BlogDetails = () => {
  const blogs = useLoaderData();
  const { id } = useParams();

  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-semibold text-red-500">
          Blog is not found
        </h2>
        <Link to="/blogs" className="btn bg-amber-300 mt-4">
          Back to Blogs page
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 rounded-lg shadow-md my-10">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-64 object-cover rounded-lg mb-5"
      />
      <h1 className="text-3xl font-bold mb-3 text-amber-700">
        {blog.title}
      </h1>
      <p className="text-gray-700 leading-relaxed mb-6">{blog.content}</p>
      <Link to="/blogs" className="btn bg-[#CADCFC]">
        ← Back to Blogs page
      </Link>
    </div>
  );
};

export default BlogDetails;