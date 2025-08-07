import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// In a real app, this content would be fetched from a CMS or database based on the slug
const blogContent = {
  'understanding-pe-ratio': {
    title: 'A Beginner\'s Guide to Understanding the P/E Ratio',
    content: `
      <p>The Price-to-Earnings (P/E) ratio is one of the most widely used metrics by investors and analysts to determine the valuation of a company. In simple terms, it tells you how much investors are willing to pay for every rupee of a company's earnings.</p>
      <h3 class="text-xl font-semibold text-white mt-6 mb-2">How is it Calculated?</h3>
      <p>The formula is straightforward: P/E Ratio = Market Price per Share / Earnings per Share (EPS).</p>
      <h3 class="text-xl font-semibold text-white mt-6 mb-2">What Does it Mean?</h3>
      <p>A high P/E ratio could mean that a stock's price is high relative to earnings and possibly overvalued. Conversely, a low P/E ratio might indicate that the current stock price is low relative to earnings and potentially undervalued.</p>
    `
  },
  // Add other blog posts here...
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = blogContent[slug];

  if (!post) {
    return <div>Post not found!</div>;
  }

  return (
    <div>
      <Link to="/help/blog" className="flex items-center text-brand-text-light hover:text-white transition-colors mb-8">
        <ArrowLeft size={20} className="mr-2" />
        Back to Blog
      </Link>
      <h1 className="text-4xl font-bold text-white mb-4">{post.title}</h1>
      <div 
        className="prose prose-invert max-w-none text-brand-text-light space-y-4"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
};

export default BlogPostPage;