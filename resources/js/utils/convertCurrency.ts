import { useCurrencyType } from "@/stores/currency";

export function useCurrencyUtils() {
    const { currency } = useCurrencyType();
    const rate = 16000;

    function convertTo(amount: number): string {
        return currency === 'idr'
            ? `Rp${amount.toLocaleString('id-ID')}`
            : `$${(amount / 16000).toLocaleString('en-US')}`;

    }

    function formatCurrency(amount: number, currency?: 'usd' | 'idr'): string {
        if (currency === 'idr') {
            return amount.toLocaleString('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 2,
            });
        } else {
            return amount.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2,
            });
        }
    }

    return { currency, convertTo, formatCurrency };
}
