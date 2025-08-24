import React from 'react';
import { ArrowRight } from 'lucide-react';

const BlogCard = ({ blog, navigate }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">
          {new Date(blog.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-rose-500 transition-colors">
          {blog.title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {blog.excerpt}
        </p>
        
        <button
          onClick={() => navigate('blog-detail', { blogId: blog.id })}
          className="inline-flex items-center text-rose-500 hover:text-rose-600 font-medium"
        >
          Read More
          <ArrowRight className="h-4 w-4 ml-1" />
        </button>
      </div>
    </div>
  );
};

export default BlogCard;