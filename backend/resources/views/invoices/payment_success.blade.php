<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Receipt - {{ $job->job_number }}</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
        }

        body {
            background-color: #070A12;
            color: #F8FAFC;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
        }

        .receipt-card {
            background: #0D1322;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 24px;
            width: 100%;
            max-width: 520px;
            padding: 40px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            text-align: center;
        }

        .badge-circle {
            width: 72px;
            height: 72px;
            border-radius: 50%;
            background: rgba(34, 197, 94, 0.12);
            border: 2px solid #22C55E;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            margin-bottom: 20px;
            color: #22C55E;
        }

        .receipt-title {
            font-size: 24px;
            font-weight: 900;
            color: #FFFFFF;
            letter-spacing: -0.02em;
        }

        .receipt-sub {
            font-size: 14px;
            color: #94A3B8;
            margin-top: 6px;
            line-height: 1.5;
        }

        .amount-box {
            background: #121A2D;
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 16px;
            padding: 20px;
            margin: 28px 0;
        }

        .amount-label {
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: #22D3EE;
        }

        .amount-val {
            font-size: 36px;
            font-weight: 900;
            color: #BEF264;
            margin-top: 4px;
        }

        .details-list {
            text-align: left;
            border-top: 1px dashed rgba(255, 255, 255, 0.1);
            border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
            padding: 16px 0;
            margin-bottom: 28px;
        }

        .detail-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 0;
            font-size: 13px;
        }

        .detail-label {
            color: #64748B;
            font-weight: 600;
        }

        .detail-val {
            color: #F8FAFC;
            font-weight: 700;
        }

        .btn-group {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .btn-primary {
            background: linear-gradient(135deg, #BEF264, #22D3EE);
            color: #000000;
            font-weight: 800;
            font-size: 14px;
            padding: 14px 20px;
            border-radius: 12px;
            text-decoration: none;
            display: block;
            border: none;
            cursor: pointer;
            transition: opacity 0.2s;
        }

        .btn-primary:hover {
            opacity: 0.9;
        }

        .btn-outline {
            background: transparent;
            color: #94A3B8;
            font-weight: 700;
            font-size: 13px;
            padding: 12px 20px;
            border-radius: 12px;
            text-decoration: none;
            border: 1px solid rgba(255, 255, 255, 0.1);
            display: block;
        }

        .btn-outline:hover {
            color: #FFFFFF;
            border-color: rgba(255, 255, 255, 0.25);
        }
    </style>
</head>
<body>

    <div class="receipt-card">
        <div class="badge-circle">✓</div>
        <h1 class="receipt-title">Payment Received</h1>
        <p class="receipt-sub">Thank you for your business. Your payment via Chapa Gateway has been authenticated and verified.</p>

        <div class="amount-box">
            <div class="amount-label">TOTAL PAID AMOUNT</div>
            <div class="amount-val">${{ number_format($amountPaid, 2) }} ETB</div>
        </div>

        <div class="details-list">
            <div class="detail-row">
                <span class="detail-label">Work Order Reference:</span>
                <span class="detail-val">{{ $job->job_number }}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Service Performed:</span>
                <span class="detail-val">{{ $job->title }}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Payment Gateway:</span>
                <span class="detail-val">Chapa Hosted Checkout</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Transaction Ref:</span>
                <span class="detail-val" style="font-family: monospace; font-size: 11px;">{{ $txRef }}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Service Contractor:</span>
                <span class="detail-val">{{ $company->name ?? 'TradeGrid Services' }}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Verification Timestamp:</span>
                <span class="detail-val">{{ \Carbon\Carbon::parse($paidAt)->format('M d, Y • h:i A') }}</span>
            </div>
        </div>

        <div class="btn-group">
            <a href="{{ route('jobs.invoice', $job->id) }}" class="btn-primary">View & Print Official Paid Invoice</a>
            <a href="{{ route('portal.track', $job->job_number) }}" class="btn-outline">Track Job Portal & Technician</a>
        </div>
    </div>

</body>
</html>
