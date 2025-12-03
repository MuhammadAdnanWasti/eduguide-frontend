import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";

const Blogs = () => {
  const allBlogs = useLoaderData();
  const [blogs, setBlogs] = useState(allBlogs);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("all");

  const topics = ["all", "AI", "Science", "Education", "Study Tips"];

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    filterBlogs(term, selectedTopic);
  };

  const handleTopicChange = (topic) => {
    setSelectedTopic(topic);
    filterBlogs(searchTerm, topic);
  };

  const filterBlogs = (term, topic) => {
    let filtered = allBlogs;
    
    // Search filter
    if (term) {
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(term) || 
        blog.intro.toLowerCase().includes(term)
      );
    }

    // Topic filter
    if (topic !== "all") {
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(topic.toLowerCase()) ||
        blog.content.toLowerCase().includes(topic.toLowerCase())
      );
    }

    setBlogs(filtered);
  };

  return (
    <div className="py-10 px-4">
      <h1 className="text-5xl font-bold text-center mb-8 text-[#00246B]">
        EduGuide AI Blog
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-center items-center">
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search blogs..."
          className="input input-bordered w-full max-w-xs"
          value={searchTerm}
          onChange={handleSearch}
        />

        {/* Topic Filters */}
        <div className="flex gap-2 flex-wrap justify-center">
          {topics.map((topic) => (
            <button
              key={topic}
              className={`btn ${
                selectedTopic === topic
                  ? "bg-[#00246B] text-white"
                  : "bg-[#CADCFC] text-black"
              }`}
              onClick={() => handleTopicChange(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="card bg-base-100 shadow-md hover:shadow-lg transition duration-300"
          >
            <figure>
              <img
                src={blog.image}
                alt={blog.title}
                className="h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-amber-700">{blog.title}</h2>
              <p className="text-gray-600">{blog.intro}</p>
              <div className="card-actions justify-end">
                <Link
                  to={`/blogs/${blog.id}`}
                  className="btn bg-[#CADCFC] text-black"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
