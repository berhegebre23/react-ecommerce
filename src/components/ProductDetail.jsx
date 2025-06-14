
import React, { useState } from 'react';

const ProductDetail = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(product.images?.[0]);

  return (

<div>Product detail Page</div>
  );
};

export default ProductDetail;
