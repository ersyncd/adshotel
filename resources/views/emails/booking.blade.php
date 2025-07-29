<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Booking Email</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background-color: #f6f9fc;
            color: #333;
            padding: 40px 20px;
            margin: 0;
        }

        .container {
            max-width: 600px;
            margin: auto;
            background: white;
            border-radius: 8px;
            box-shadow: 0 0 5px rgba(0, 0, 0, 0.05);
            padding: 30px;
        }

        .header {
            border-bottom: 2px solid #2a7ae2;
            padding-bottom: 12px;
            margin-bottom: 24px;
        }

        h2 {
            color: #2a7ae2;
            margin: 0;
            font-size: 24px;
        }

        .content p {
            margin: 12px 0;
            font-size: 15px;
            line-height: 1.6;
        }

        .label {
            font-weight: bold;
            color: #555;
        }

        .message {
            padding: 16px;
            background-color: #f1f5f9;
            border-left: 4px solid #2a7ae2;
            border-radius: 4px;
            white-space: pre-wrap;
        }

        .footer {
            font-size: 13px;
            color: #999;
            margin-top: 40px;
            border-top: 1px solid #eee;
            padding-top: 16px;
            text-align: center;
        }

        a.button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #2a7ae2;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            margin-top: 20px;
        }

        a.button:hover {
            background-color: #1e64c8;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>Halo, {{ $booking->guest_name }}!</h2>
            <h3 style="color:#2a7ae2; margin-top:8px;">Konfirmasi Pemesanan Kamar</h3>
        </div>
        <div class="content">
            <p>Detail pemesanan Anda:</p>
            <ul style="padding-left:18px; margin-bottom:18px;">
                <li><span class="label">Book Id:</span> {{ $booking->booking_id }}</li>
                <li><span class="label">Kamar:</span> {{ $booking->room->name }}</li>
                @if (isset($booking->check_in))
                    <li><span class="label">Check-in:</span> {{ $booking->check_in }}</li>
                @endif
                @if (isset($booking->check_out))
                    <li><span class="label">Check-out:</span> {{ $booking->check_out }}</li>
                @endif
                @if (isset($booking->room->capacity))
                    <li><span class="label">Jumlah Tamu:</span> {{ $booking->room->capacity }}</li>
                @endif
                @if (isset($booking->room->price))
                    <li><span class="label">Harga:</span> Rp.
                        {{ number_format($booking->room->price, 0, ',', '.') }}/malam</li>
                    <li><span class="label">Total:</span> Rp. {{ number_format($booking->total_price, 0, ',', '.') }}
                        ({{ $booking->nights }} malam)</li>
                @endif
            </ul>
            <div class="message">
                Jika Anda memiliki pertanyaan atau membutuhkan bantuan lebih lanjut, silakan hubungi kami.
            </div>
            <p style="margin-top:24px;">Salam hangat,<br><strong>Tim ADSHotel</strong></p>
        </div>
        <div class="footer">
            &copy; {{ date('Y') }} ADSHotel. All rights reserved.
        </div>
    </div>
</body>

</html>
