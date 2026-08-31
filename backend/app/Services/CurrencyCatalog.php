<?php

namespace App\Services;

class CurrencyCatalog
{
    /**
     * Master repository of world currencies with codes, symbols, names, and country metadata.
     *
     * @return array<int, array{code: string, name: string, symbol: string, country: string}>
     */
    public static function all(): array
    {
        return [
            ['code' => 'USD', 'name' => 'US Dollar', 'symbol' => '$', 'country' => 'United States'],
            ['code' => 'EUR', 'name' => 'Euro', 'symbol' => '€', 'country' => 'European Union'],
            ['code' => 'GBP', 'name' => 'British Pound', 'symbol' => '£', 'country' => 'United Kingdom'],
            ['code' => 'ETB', 'name' => 'Ethiopian Birr', 'symbol' => 'Br', 'country' => 'Ethiopia'],
            ['code' => 'CAD', 'name' => 'Canadian Dollar', 'symbol' => 'CA$', 'country' => 'Canada'],
            ['code' => 'AUD', 'name' => 'Australian Dollar', 'symbol' => 'AU$', 'country' => 'Australia'],
            ['code' => 'JPY', 'name' => 'Japanese Yen', 'symbol' => '¥', 'country' => 'Japan'],
            ['code' => 'CNY', 'name' => 'Chinese Yuan', 'symbol' => '¥', 'country' => 'China'],
            ['code' => 'INR', 'name' => 'Indian Rupee', 'symbol' => '₹', 'country' => 'India'],
            ['code' => 'AED', 'name' => 'UAE Dirham', 'symbol' => 'AED', 'country' => 'United Arab Emirates'],
            ['code' => 'SAR', 'name' => 'Saudi Riyal', 'symbol' => 'SAR', 'country' => 'Saudi Arabia'],
            ['code' => 'QAR', 'name' => 'Qatari Riyal', 'symbol' => 'QAR', 'country' => 'Qatar'],
            ['code' => 'KWD', 'name' => 'Kuwaiti Dinar', 'symbol' => 'KD', 'country' => 'Kuwait'],
            ['code' => 'BHD', 'name' => 'Bahraini Dinar', 'symbol' => 'BD', 'country' => 'Bahrain'],
            ['code' => 'OMR', 'name' => 'Omani Rial', 'symbol' => 'OMR', 'country' => 'Oman'],
            ['code' => 'KES', 'name' => 'Kenyan Shilling', 'symbol' => 'KSh', 'country' => 'Kenya'],
            ['code' => 'NGN', 'name' => 'Nigerian Naira', 'symbol' => '₦', 'country' => 'Nigeria'],
            ['code' => 'GHS', 'name' => 'Ghanaian Cedi', 'symbol' => 'GH₵', 'country' => 'Ghana'],
            ['code' => 'ZAR', 'name' => 'South African Rand', 'symbol' => 'R', 'country' => 'South Africa'],
            ['code' => 'EGP', 'name' => 'Egyptian Pound', 'symbol' => 'E£', 'country' => 'Egypt'],
            ['code' => 'TZS', 'name' => 'Tanzanian Shilling', 'symbol' => 'TSh', 'country' => 'Tanzania'],
            ['code' => 'UGX', 'name' => 'Ugandan Shilling', 'symbol' => 'USh', 'country' => 'Uganda'],
            ['code' => 'RWF', 'name' => 'Rwandan Franc', 'symbol' => 'RF', 'country' => 'Rwanda'],
            ['code' => 'DJF', 'name' => 'Djiboutian Franc', 'symbol' => 'Fdj', 'country' => 'Djibouti'],
            ['code' => 'SOS', 'name' => 'Somali Shilling', 'symbol' => 'So.Sh.', 'country' => 'Somalia'],
            ['code' => 'SDG', 'name' => 'Sudanese Pound', 'symbol' => 'SDG', 'country' => 'Sudan'],
            ['code' => 'CHF', 'name' => 'Swiss Franc', 'symbol' => 'CHF', 'country' => 'Switzerland'],
            ['code' => 'SEK', 'name' => 'Swedish Krona', 'symbol' => 'kr', 'country' => 'Sweden'],
            ['code' => 'NOK', 'name' => 'Norwegian Krone', 'symbol' => 'kr', 'country' => 'Norway'],
            ['code' => 'DKK', 'name' => 'Danish Krone', 'symbol' => 'kr', 'country' => 'Denmark'],
            ['code' => 'PLN', 'name' => 'Polish Zloty', 'symbol' => 'zł', 'country' => 'Poland'],
            ['code' => 'CZK', 'name' => 'Czech Koruna', 'symbol' => 'Kč', 'country' => 'Czech Republic'],
            ['code' => 'HUF', 'name' => 'Hungarian Forint', 'symbol' => 'Ft', 'country' => 'Hungary'],
            ['code' => 'RON', 'name' => 'Romanian Leu', 'symbol' => 'lei', 'country' => 'Romania'],
            ['code' => 'BGN', 'name' => 'Bulgarian Lev', 'symbol' => 'лв', 'country' => 'Bulgaria'],
            ['code' => 'TRY', 'name' => 'Turkish Lira', 'symbol' => '₺', 'country' => 'Turkey'],
            ['code' => 'ILS', 'name' => 'Israeli New Shekel', 'symbol' => '₪', 'country' => 'Israel'],
            ['code' => 'SGD', 'name' => 'Singapore Dollar', 'symbol' => 'S$', 'country' => 'Singapore'],
            ['code' => 'HKD', 'name' => 'Hong Kong Dollar', 'symbol' => 'HK$', 'country' => 'Hong Kong'],
            ['code' => 'NZD', 'name' => 'New Zealand Dollar', 'symbol' => 'NZ$', 'country' => 'New Zealand'],
            ['code' => 'KRW', 'name' => 'South Korean Won', 'symbol' => '₩', 'country' => 'South Korea'],
            ['code' => 'TWD', 'name' => 'New Taiwan Dollar', 'symbol' => 'NT$', 'country' => 'Taiwan'],
            ['code' => 'MYR', 'name' => 'Malaysian Ringgit', 'symbol' => 'RM', 'country' => 'Malaysia'],
            ['code' => 'THB', 'name' => 'Thai Baht', 'symbol' => '฿', 'country' => 'Thailand'],
            ['code' => 'IDR', 'name' => 'Indonesian Rupiah', 'symbol' => 'Rp', 'country' => 'Indonesia'],
            ['code' => 'PHP', 'name' => 'Philippine Peso', 'symbol' => '₱', 'country' => 'Philippines'],
            ['code' => 'VND', 'name' => 'Vietnamese Dong', 'symbol' => '₫', 'country' => 'Vietnam'],
            ['code' => 'PKR', 'name' => 'Pakistani Rupee', 'symbol' => '₨', 'country' => 'Pakistan'],
            ['code' => 'BDT', 'name' => 'Bangladeshi Taka', 'symbol' => '৳', 'country' => 'Bangladesh'],
            ['code' => 'LKR', 'name' => 'Sri Lankan Rupee', 'symbol' => 'Rs', 'country' => 'Sri Lanka'],
            ['code' => 'NPR', 'name' => 'Nepalese Rupee', 'symbol' => 'रू', 'country' => 'Nepal'],
            ['code' => 'BRL', 'name' => 'Brazilian Real', 'symbol' => 'R$', 'country' => 'Brazil'],
            ['code' => 'MXN', 'name' => 'Mexican Peso', 'symbol' => 'Mex$', 'country' => 'Mexico'],
            ['code' => 'ARS', 'name' => 'Argentine Peso', 'symbol' => '$', 'country' => 'Argentina'],
            ['code' => 'CLP', 'name' => 'Chilean Peso', 'symbol' => 'CLP$', 'country' => 'Chile'],
            ['code' => 'COP', 'name' => 'Colombian Peso', 'symbol' => 'COL$', 'country' => 'Colombia'],
            ['code' => 'PEN', 'name' => 'Peruvian Sol', 'symbol' => 'S/.', 'country' => 'Peru'],
            ['code' => 'CRC', 'name' => 'Costa Rican Colón', 'symbol' => '₡', 'country' => 'Costa Rica'],
            ['code' => 'DOP', 'name' => 'Dominican Peso', 'symbol' => 'RD$', 'country' => 'Dominican Republic'],
            ['code' => 'JMD', 'name' => 'Jamaican Dollar', 'symbol' => 'J$', 'country' => 'Jamaica'],
            ['code' => 'TTD', 'name' => 'Trinidad and Tobago Dollar', 'symbol' => 'TT$', 'country' => 'Trinidad and Tobago'],
            ['code' => 'MAD', 'name' => 'Moroccan Dirham', 'symbol' => 'MAD', 'country' => 'Morocco'],
            ['code' => 'DZD', 'name' => 'Algerian Dinar', 'symbol' => 'DA', 'country' => 'Algeria'],
            ['code' => 'TND', 'name' => 'Tunisian Dinar', 'symbol' => 'DT', 'country' => 'Tunisia'],
            ['code' => 'ZMW', 'name' => 'Zambian Kwacha', 'symbol' => 'ZK', 'country' => 'Zambia'],
            ['code' => 'MWK', 'name' => 'Malawian Kwacha', 'symbol' => 'MK', 'country' => 'Malawi'],
            ['code' => 'BWP', 'name' => 'Botswana Pula', 'symbol' => 'P', 'country' => 'Botswana'],
            ['code' => 'NAD', 'name' => 'Namibian Dollar', 'symbol' => 'N$', 'country' => 'Namibia'],
            ['code' => 'MUR', 'name' => 'Mauritian Rupee', 'symbol' => '₨', 'country' => 'Mauritius'],
            ['code' => 'SCR', 'name' => 'Seychellois Rupee', 'symbol' => 'SR', 'country' => 'Seychelles'],
            ['code' => 'XOF', 'name' => 'West African CFA Franc', 'symbol' => 'CFA', 'country' => 'BCEAO (Senegal, Ivory Coast, etc.)'],
            ['code' => 'XAF', 'name' => 'Central African CFA Franc', 'symbol' => 'FCFA', 'country' => 'BEAC (Cameroon, Gabon, etc.)'],
            ['code' => 'JOD', 'name' => 'Jordanian Dinar', 'symbol' => 'JD', 'country' => 'Jordan'],
            ['code' => 'LBP', 'name' => 'Lebanese Pound', 'symbol' => 'L£', 'country' => 'Lebanon'],
            ['code' => 'IQD', 'name' => 'Iraqi Dinar', 'symbol' => 'IQD', 'country' => 'Iraq'],
            ['code' => 'GEL', 'name' => 'Georgian Lari', 'symbol' => '₾', 'country' => 'Georgia'],
            ['code' => 'AZN', 'name' => 'Azerbaijani Manat', 'symbol' => '₼', 'country' => 'Azerbaijan'],
            ['code' => 'KZT', 'name' => 'Kazakhstani Tenge', 'symbol' => '₸', 'country' => 'Kazakhstan'],
            ['code' => 'UZS', 'name' => 'Uzbekistani Som', 'symbol' => 'soʻm', 'country' => 'Uzbekistan'],
            ['code' => 'UAH', 'name' => 'Ukrainian Hryvnia', 'symbol' => '₴', 'country' => 'Ukraine'],
            ['code' => 'ISK', 'name' => 'Icelandic Króna', 'symbol' => 'kr', 'country' => 'Iceland'],
            ['code' => 'RSD', 'name' => 'Serbian Dinar', 'symbol' => 'din.', 'country' => 'Serbia'],
            ['code' => 'BAM', 'name' => 'Bosnia-Herzegovina Convertible Mark', 'symbol' => 'KM', 'country' => 'Bosnia and Herzegovina'],
            ['code' => 'ALL', 'name' => 'Albanian Lek', 'symbol' => 'Lek', 'country' => 'Albania'],
            ['code' => 'MKD', 'name' => 'Macedonian Denar', 'symbol' => 'ден', 'country' => 'North Macedonia'],
        ];
    }

    /**
     * Find currency metadata by code.
     */
    public static function find(string $code): ?array
    {
        $codeUpper = strtoupper(trim($code));
        foreach (self::all() as $currency) {
            if ($currency['code'] === $codeUpper) {
                return $currency;
            }
        }
        return null;
    }

    /**
     * Get symbol for a given currency code.
     */
    public static function getSymbol(string $code, string $default = '$'): string
    {
        $found = self::find($code);
        return $found['symbol'] ?? $default;
    }
}
