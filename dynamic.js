import React from 'react';

// Define the DynamicMarquee component
const DynamicMarquee = ({ className, direction, reverse, repeat, children }) => {
  return (
    <div className={className} style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
      <marquee direction={direction} scrollamount={reverse ? 2 : 1} loop={repeat ? -1 : 1}>
        {children}
      </marquee>
    </div>
  );
};

export default DynamicMarquee;
