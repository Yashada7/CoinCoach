import React from 'react';

const LearningModule = ({ children, title, description, headingLevel = 2, className = '' }) => {
  const Heading = `h${Math.min(Math.max(1, headingLevel), 6)}`; // ensure 1-6
  const titleId = title ? `module-title-${Math.random().toString(36).slice(2,8)}` : undefined;

  return (
    <section
      className={`learning-module bg-white shadow-sm rounded-lg p-6 ${className}`}
      role="region"
      aria-labelledby={titleId}
    >
      {title && (
        // eslint-disable-next-line react/jsx-pascal-case
        React.createElement(
          Heading,
          { id: titleId, className: 'text-2xl md:text-3xl font-bold mb-2' },
          title
        )
      )}

      {description && <p className="text-gray-700 mb-4">{description}</p>}

      <div className="module-content prose max-w-none">{children}</div>
    </section>
  );
};

export default LearningModule;