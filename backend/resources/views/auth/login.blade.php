<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FieldOps SaaS - Sign In</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <style>
        :root {
            --bg-main: #070A12;
            --bg-card: #0F172A;
            --border-color: rgba(255, 255, 255, 0.1);
            --primary: #3B82F6;
            --primary-glow: rgba(59, 130, 246, 0.35);
            --text-main: #F8FAFC;
            --text-muted: #94A3B8;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Plus Jakarta Sans', sans-serif;
        }

        body {
            background: radial-gradient(circle at 50% 20%, #1E293B 0%, #070A12 70%);
            color: var(--text-main);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
        }

        .login-card {
            background-color: rgba(15, 23, 42, 0.85);
            backdrop-filter: blur(16px);
            border: 1px solid var(--border-color);
            border-radius: 20px;
            width: 100%;
            max-width: 440px;
            padding: 36px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
        }

        .logo-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            margin-bottom: 24px;
        }

        .logo-icon {
            width: 44px;
            height: 44px;
            background: linear-gradient(135deg, #2563EB, #06B6D4);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            color: white;
            box-shadow: 0 8px 20px var(--primary-glow);
        }

        .logo-title {
            font-size: 22px;
            font-weight: 800;
            letter-spacing: -0.02em;
        }

        .login-desc {
            text-align: center;
            color: var(--text-muted);
            font-size: 14px;
            margin-bottom: 28px;
        }

        .form-group {
            margin-bottom: 18px;
        }

        .form-label {
            display: block;
            font-size: 13px;
            font-weight: 600;
            color: var(--text-muted);
            margin-bottom: 6px;
        }

        .form-control {
            width: 100%;
            background-color: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            border-radius: 10px;
            padding: 12px 14px;
            color: white;
            font-size: 14px;
            outline: none;
            transition: all 0.2s;
        }

        .form-control:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px var(--primary-glow);
            background-color: rgba(255, 255, 255, 0.08);
        }

        .btn-submit {
            width: 100%;
            background: linear-gradient(135deg, #2563EB, #1D4ED8);
            color: white;
            border: none;
            border-radius: 10px;
            padding: 12px;
            font-size: 15px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 6px 20px var(--primary-glow);
            transition: all 0.2s;
            margin-top: 8px;
        }

        .btn-submit:hover {
            background: linear-gradient(135deg, #1D4ED8, #1E40AF);
            transform: translateY(-1px);
        }

        .demo-box {
            margin-top: 24px;
            padding: 14px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid var(--border-color);
            border-radius: 12px;
        }

        .demo-title {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #60A5FA;
            font-weight: 700;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .demo-chips {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .demo-btn {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: #CBD5E1;
            padding: 8px 10px;
            border-radius: 8px;
            font-size: 12px;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            transition: all 0.2s;
        }

        .demo-btn:hover {
            background: rgba(59, 130, 246, 0.15);
            border-color: rgba(59, 130, 246, 0.4);
            color: white;
        }

        .error-msg {
            background: rgba(239, 68, 68, 0.15);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #F87171;
            padding: 10px 14px;
            border-radius: 8px;
            font-size: 13px;
            margin-bottom: 16px;
        }
    </style>
</head>
<body>

    <div class="login-card">
        <div class="logo-wrap">
            <div class="logo-icon">
                <i class="fa-solid fa-bolt-lightning"></i>
            </div>
            <div class="logo-title">FieldOps SaaS</div>
        </div>
        
        <p class="login-desc">Sign in to your Trade Dispatch & Field Operations Portal</p>

        @if($errors->any())
            <div class="error-msg">
                <i class="fa-solid fa-triangle-exclamation"></i>
                {{ $errors->first() }}
            </div>
        @endif

        <form action="{{ route('login') }}" method="POST" id="loginForm">
            @csrf
            <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" name="email" id="emailInput" class="form-control" placeholder="name@company.com" value="dispatcher@apex.com" required>
            </div>

            <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" name="password" id="passwordInput" class="form-control" value="password123" required>
            </div>

            <button type="submit" class="btn-submit">
                Sign In to Dashboard <i class="fa-solid fa-arrow-right" style="margin-left: 6px;"></i>
            </button>
        </form>

        <div class="demo-box">
            <div class="demo-title">
                <i class="fa-solid fa-key"></i> Quick Demo Logins (1-Click Fill)
            </div>
            <div class="demo-chips">
                <div class="demo-btn" onclick="fillDemo('dispatcher@apex.com')">
                    <span><strong>Dispatcher</strong> (Marcus Vance)</span>
                    <i class="fa-solid fa-arrow-turn-down"></i>
                </div>
                <div class="demo-btn" onclick="fillDemo('alex@apex.com')">
                    <span><strong>Technician</strong> (Alex Rivera - Plumbing)</span>
                    <i class="fa-solid fa-arrow-turn-down"></i>
                </div>
                <div class="demo-btn" onclick="fillDemo('sarah@apex.com')">
                    <span><strong>Technician</strong> (Sarah Jenkins - HVAC)</span>
                    <i class="fa-solid fa-arrow-turn-down"></i>
                </div>
            </div>
        </div>
    </div>

    <script>
        function fillDemo(email) {
            document.getElementById('emailInput').value = email;
            document.getElementById('passwordInput').value = 'password123';
        }
    </script>
</body>
</html>
