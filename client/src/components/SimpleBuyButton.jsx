import { useState } from 'react';

export default function SimpleBuyButton({ 
  productId, 
  buttonText = 'شراء كتاب Sachkunde (€50)', 
  customerLanguage = 'ar',
  className = ''
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleBuyClick = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/trpc/stripe.createCheckout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          json: {
            productId,
            customerLanguage,
          }
        }),
      });

      const data = await response.json();
      
      if (data.result?.data?.json?.url) {
        window.location.href = data.result.data.json.url;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert(
        customerLanguage === 'ar' 
          ? 'حدث خطأ أثناء إنشاء جلسة الدفع'
          : customerLanguage === 'de'
          ? 'Fehler beim Erstellen der Zahlungssitzung'
          : 'Error creating checkout session'
      );
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuyClick}
      disabled={isLoading}
      className={`cta-button ${isLoading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      style={{
        display: 'inline-block',
        padding: '1rem 2.5rem',
        background: 'linear-gradient(135deg, #00D9FF 0%, #0099CC 100%)',
        color: '#000814',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '1.1rem',
        borderRadius: '50px',
        border: 'none',
        cursor: isLoading ? 'not-allowed' : 'pointer',
        transition: 'all 0.3s',
        boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)',
        marginTop: '2rem',
      }}
    >
      {isLoading ? (
        customerLanguage === 'ar' ? 'جاري التحميل...' : customerLanguage === 'de' ? 'Wird geladen...' : 'Loading...'
      ) : (
        buttonText
      )}
    </button>
  );
}
