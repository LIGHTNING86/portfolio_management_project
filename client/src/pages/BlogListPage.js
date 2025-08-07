import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  { slug: 'understanding-pe-ratio', title: 'A Beginner\'s Guide to Understanding the P/E Ratio', excerpt: 'The Price-to-Earnings ratio is a key metric for valuing a company. Learn what it means and how to use it.', category: 'Investing 101' },
  { slug: 'diversification-is-key', title: 'Diversification is Key: Don\'t Put All Your Eggs in One Basket', excerpt: 'Explore why spreading your investments across various assets and sectors is crucial for managing risk.', category: 'Strategy' },
  { slug: 'what-is-an-index-fund', title: 'What is an Index Fund and Why Should You Care?', excerpt: 'Index funds offer a simple and effective way to invest in the broader market. Discover how they work.', category: 'Mutual Funds' },
];

const BlogListPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Acunetix Blog</h1>
      <div className="space-y-6">
        {blogPosts.map(post => (
          <Link to={`/help/blog/${post.slug}`} key={post.slug} className="block bg-brand-gray p-6 rounded-lg border border-brand-border hover:border-brand-blue transition-colors">
            <p className="text-sm font-semibold text-brand-blue mb-1">{post.category}</p>
            <h2 className="text-xl font-semibold text-white mb-2">{post.title}</h2>
            <p className="text-brand-text-light">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogListPage;