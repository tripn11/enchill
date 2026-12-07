export default function PriceLoading() {
  return (
    <div className="price-loading" role="status" aria-live="polite">
      <span className="price-loading-spinner" aria-hidden="true" />
      <p>Loading price list...</p>
    </div>
  );
}
