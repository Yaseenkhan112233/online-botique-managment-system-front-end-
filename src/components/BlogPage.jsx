import React from 'react';
import BlogCard from './BlogCard';

const BlogPage = ({ navigate, blogs }) => {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Our Blog</h1>
          <p className="text-gray-600">Fashion insights, style tips, and industry trends</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} navigate={navigate} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;