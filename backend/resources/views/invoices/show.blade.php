<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invoice - {{ $job->job_number }} - {{ $company->name }}</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
        }

        body {
            background-color: #F8FAFC;
            color: #0F172A;
            padding: 40px 20px;
            display: flex;
            justify-content: center;
        }

        .invoice-card {
            background: #FFFFFF;
            width: 100%;
            max-width: 800px;
            padding: 48px;
            border-radius: 16px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
            border: 1px solid #E2E8F0;
        }

        .invoice-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            padding-bottom: 32px;
            border-bottom: 2px solid #F1F5F9;
            margin-bottom: 32px;
        }

        .company-logo {
            font-size: 24px;
            font-weight: 800;
            color: #0F172A;
            letter-spacing: -0.02em;
        }

        .company-info {
            font-size: 13px;
            color: #64748B;
            margin-top: 6px;
            line-height: 1.5;
        }

        .invoice-title-box {
            text-align: right;
        }

        .invoice-title {
            font-size: 28px;
            font-weight: 800;
            color: #0F172A;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .invoice-number {
            font-size: 14px;
            font-weight: 700;
            color: #F59E0B;
            margin-top: 4px;
        }

        .invoice-meta {
            font-size: 13px;
            color: #64748B;
            margin-top: 6px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 32px;
            margin-bottom: 36px;
        }

        .info-block h4 {
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #94A3B8;
            margin-bottom: 8px;
        }

        .info-block p {
            font-size: 14px;
            color: #1E293B;
            line-height: 1.6;
        }

        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 36px;
        }

        .items-table th {
            background-color: #F8FAFC;
            color: #475569;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 14px 16px;
            text-align: left;
            border-bottom: 2px solid #E2E8F0;
        }

        .items-table td {
            padding: 16px;
            font-size: 14px;
            color: #334155;
            border-bottom: 1px solid #F1F5F9;
        }

        .items-table td.amount {
            text-align: right;
            font-weight: 700;
            color: #0F172A;
        }

        .totals-section {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 36px;
        }

        .totals-box {
            width: 320px;
        }

        .totals-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            font-size: 13px;
            color: #64748B;
        }

        .totals-row.grand-total {
            border-top: 2px solid #E2E8F0;
            padding-top: 12px;
            margin-top: 8px;
            font-size: 18px;
            font-weight: 800;
            color: #0F172A;
        }

        .footer-note {
            padding-top: 24px;
            border-top: 1px solid #F1F5F9;
            text-align: center;
            font-size: 12px;
            color: #94A3B8;
        }

        .print-btn-bar {
            position: fixed;
            bottom: 24px;
            right: 24px;
            display: flex;
            gap: 12px;
        }

        .btn-print {
            background: #0F172A;
            color: #FFFFFF;
            border: none;
            padding: 12px 24px;
            border-radius: 10px;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        @media print {
            body {
                background: #FFF;
                padding: 0;
            }
            .invoice-card {
                border: none;
                box-shadow: none;
                padding: 0;
                max-width: 100%;
            }
            .print-btn-bar {
                display: none;
            }
        }
    </style>
</head>
<body>

    <div class="invoice-card">
        <!-- Invoice Header -->
        <div class="invoice-header">
            <div>
                <div class="company-logo">{{ $company->name }}</div>
                <div class="company-info">
                    {{ $company->industry ?? 'Field Operations & Service' }}<br>
                    Licensed & Insured Professional Services
                </div>
            </div>
            <div class="invoice-title-box">
                <div class="invoice-title">INVOICE</div>
                <div class="invoice-number"># {{ $job->job_number }}</div>
                <div class="invoice-meta">
                    <strong>Date Issued:</strong> {{ now()->format('M d, Y') }}<br>
                    <strong>Status:</strong> {{ \App\Models\Transaction::where('service_job_id', $job->id)->where('status', 'paid')->exists() ? 'PAID / SETTLED' : 'PENDING PAYMENT' }}
                </div>
            </div>
        </div>

        <!-- Client & Job Info Grid -->
        <div class="info-grid">
            <div class="info-block">
                <h4>Billed To (Client):</h4>
                <p>
                    <strong>{{ $job->customer->name }}</strong><br>
                    {{ $job->customer->address }}<br>
                    Phone: {{ $job->customer->phone }}
                </p>
            </div>

            <div class="info-block">
                <h4>Service & Technician:</h4>
                <p>
                    <strong>Assigned Tech:</strong> {{ $job->technician->name ?? 'Field Service Team' }}<br>
                    <strong>Specialty:</strong> {{ $job->technician->specialty ?? 'Field Operations' }}<br>
                    <strong>Service Date:</strong> {{ $job->completed_at ? \Carbon\Carbon::parse($job->completed_at)->format('M d, Y') : now()->format('M d, Y') }}
                </p>
            </div>
        </div>

        @php
            // Calculate itemized totals cleanly
            $sym = $company->currency_symbol ?: '$';
            $curr = $company->currency ?: 'USD';
            $partsCost = (float) ($job->jobParts ? $job->jobParts->sum('total_price') : 0);
            $baseLaborCost = (float) ($job->estimated_cost ?: 300.00);
            $grandTotal = round($baseLaborCost + $partsCost, 2);
        @endphp

        <!-- Itemized Billing Table -->
        <table class="items-table">
            <thead>
                <tr>
                    <th>Item Description / Service Performed</th>
                    <th style="width: 80px; text-align: center;">Qty</th>
                    <th style="width: 120px; text-align: right;">Unit Price</th>
                    <th style="width: 120px; text-align: right;">Amount</th>
                </tr>
            </thead>
            <tbody>
                <!-- 1. Primary Service Labor Fee -->
                <tr>
                    <td>
                        <strong>{{ $job->title }}</strong><br>
                        <span style="font-size: 12px; color: #64748B;">{{ $job->description ?: 'On-site technical labor, diagnostic assessment, and completed work.' }}</span>
                    </td>
                    <td style="text-align: center;">1</td>
                    <td style="text-align: right;">{{ $sym }}{{ number_format($baseLaborCost, 2) }}</td>
                    <td class="amount">{{ $sym }}{{ number_format($baseLaborCost, 2) }}</td>
                </tr>

                <!-- 2. Itemized Replacement Parts Used -->
                @if($job->jobParts && count($job->jobParts) > 0)
                    @foreach($job->jobParts as $part)
                        <tr>
                            <td>
                                <strong>{{ $part->inventoryItem->name ?? 'Material / Part' }}</strong><br>
                                <span style="font-size: 12px; color: #64748B;">SKU: {{ $part->inventoryItem->sku ?? 'N/A' }}</span>
                            </td>
                            <td style="text-align: center;">{{ $part->quantity }}</td>
                            <td style="text-align: right;">{{ $sym }}{{ number_format($part->unit_price, 2) }}</td>
                            <td class="amount">{{ $sym }}{{ number_format($part->total_price, 2) }}</td>
                        </tr>
                    @endforeach
                @endif
            </tbody>
        </table>

        <!-- Totals Section -->
        <div class="totals-section">
            <div class="totals-box">
                <div class="totals-row">
                    <span>Base Service Labor:</span>
                    <span>{{ $sym }}{{ number_format($baseLaborCost, 2) }}</span>
                </div>
                @if($partsCost > 0)
                    <div class="totals-row">
                        <span>Parts & Materials:</span>
                        <span>{{ $sym }}{{ number_format($partsCost, 2) }}</span>
                    </div>
                @endif
                <div class="totals-row">
                    <span>Sales Tax (0%):</span>
                    <span>{{ $sym }}0.00</span>
                </div>
                <div class="totals-row grand-total">
                    <span>Total Amount Due:</span>
                    <span style="color: #0F172A;">{{ $sym }}{{ number_format($grandTotal, 2) }} {{ $curr }}</span>
                </div>
            </div>
        </div>

        <!-- Online Payment Gateway Section -->
        @php
            // Single source of truth: a real Transaction with status=paid linked via service_job_id.
            // This is identical to the logic used by the Payments Kanban board.
            $isPaid = \App\Models\Transaction::where('service_job_id', $job->id)->where('status', 'paid')->exists();
            $payUrl = route('invoices.pay', $job->id);
            $qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=110x110&margin=0&data=' . urlencode($payUrl);
        @endphp

        <div style="margin-top: 32px; padding: 24px; border-radius: 12px; background: {{ $isPaid ? '#F0FDF4' : '#F8FAFC' }}; border: 1.5px solid {{ $isPaid ? '#86EFAC' : '#E2E8F0' }}; display: flex; justify-content: space-between; align-items: center; gap: 24px;">
            <div style="flex: 1;">
                @if($isPaid)
                    <div style="display: inline-flex; align-items: center; gap: 6px; background: #DCFCE7; color: #166534; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                        ✓ Paid in Full
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; color: #14532D;">Invoice Settled</h3>
                    <p style="font-size: 13px; color: #15803D; margin-top: 4px;">This invoice was authenticated and paid in full. Thank you for your business!</p>
                @else
                    <div style="display: inline-flex; align-items: center; gap: 6px; background: #FEF3C7; color: #92400E; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                        ⚡ Online Payment Available
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; color: #0F172A;">Pay Securely Online</h3>
                    <p style="font-size: 13px; color: #64748B; margin-top: 4px;">Click the button below or scan the QR code to settle this invoice instantly via Chapa (Mobile Money / Bank Transfer / Card).</p>
                    <div style="margin-top: 14px;">
                        <a href="{{ $payUrl }}" style="display: inline-block; background: linear-gradient(135deg, #0284C7, #0EA5E9); color: #FFFFFF; font-weight: 800; font-size: 14px; padding: 12px 24px; border-radius: 8px; text-decoration: none; box-shadow: 0 4px 12px rgba(14, 165, 233, 0.25);">
                            Pay {{ $sym }}{{ number_format($grandTotal, 2) }} {{ $curr }} with Chapa →
                        </a>
                    </div>
                @endif
            </div>

            @if(!$isPaid)
                <div style="text-align: center; border-left: 1px dashed #CBD5E1; padding-left: 24px;">
                    <img src="{{ $qrUrl }}" alt="Scan to Pay QR Code" style="width: 100px; height: 100px; border-radius: 8px; border: 1px solid #E2E8F0;" />
                    <span style="display: block; font-size: 10px; font-weight: 700; color: #94A3B8; margin-top: 6px; text-transform: uppercase;">Scan to Pay</span>
                </div>
            @endif
        </div>

        <!-- Footer Note -->
        <div class="footer-note">
            <p>Thank you for choosing {{ $company->name }}. For any questions regarding this invoice, please contact support.</p>
        </div>
    </div>

    <!-- Print Action Bar -->
    <div class="print-btn-bar" style="display: flex; gap: 12px; justify-content: center;">
        @if(!$isPaid)
            <a href="{{ $payUrl }}" class="btn-print" style="background: #0284C7; text-decoration: none; display: inline-flex; align-items: center;">💳 Pay with Chapa</a>
        @endif
        <button onclick="window.print()" class="btn-print">🖨️ Print / Download PDF</button>
    </div>

</body>
</html>
