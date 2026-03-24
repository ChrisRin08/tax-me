export const calcTotals = (items, taxRate, mode = 'pre-tax', discount = 0) => {
  const taxableSubtotal = items
    .filter((item) => !item.taxExempt)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  const exemptSubtotal = items
    .filter((item) => item.taxExempt)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  const subtotal = taxableSubtotal + exemptSubtotal;
  const discountAmount = discount > 0 ? (subtotal * discount) / 100 : 0;
  const discountedTaxable = taxableSubtotal - discountAmount;

  if (mode === 'inclusive') {
    const preTaxAmount = discountedTaxable / (1 + taxRate);
    const taxAmount = discountedTaxable - preTaxAmount;
    return {
      subtotal,
      discountAmount,
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      total: parseFloat((preTaxAmount + exemptSubtotal).toFixed(2)),
    };
  }

  const taxAmount = discountedTaxable * taxRate;
  const total = subtotal - discountAmount + taxAmount;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    discountAmount: parseFloat(discountAmount.toFixed(2)),
    taxAmount: parseFloat(taxAmount.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
};
