export const formatCurrency = (value) => {
  const amount = Number.parseFloat(value);

  if (Number.isNaN(amount)) {
    return value ? `$${value}` : '';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export const getProductKey = (product) => {
  return String(product.id || product.sku || product.uid || product.url || product.name);
}

export const shouldShowMsrp = (product) => {
  const price = Number.parseFloat(product.price);
  const msrp = Number.parseFloat(product.msrp);

  return !Number.isNaN(msrp) && !Number.isNaN(price) && msrp > price;
}
