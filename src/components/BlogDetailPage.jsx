import React from 'react';
import BlogCard from './BlogCard';

const BlogDetailPage = ({ blogId, blogs, navigate }) => {
  const blog = blogs.find(b => b.id === parseInt(blogId));
  
  if (!blog) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Blog Post Not Found</h2>
        <p className="text-gray-600">The blog post you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="text-sm text-gray-500 mb-4">
              {new Date(blog.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{blog.title}</h1>
          </div>
          
          <div className="mb-8">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-64 lg:h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">{blog.excerpt}</p>
            <div className="text-gray-700 leading-relaxed space-y-4">
              {blog.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
          
          {/* Related Articles */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogs.filter(b => b.id !== blog.id).slice(0, 2).map((relatedBlog) => (
                <BlogCard key={relatedBlog.id} blog={relatedBlog} navigate={navigate} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;