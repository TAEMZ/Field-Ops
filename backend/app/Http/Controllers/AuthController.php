<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLoginForm()
    {
        if (Auth::check()) {
            $user = Auth::user();
            if ($user->company && !$user->company->onboarding_completed) {
                return redirect()->route('onboarding.index');
            }
            return redirect()->route('dashboard');
        }
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate();
            
            $user = Auth::user();
            if ($user->company && !$user->company->onboarding_completed) {
                return redirect()->route('onboarding.index');
            }

            return redirect()->intended(route('dashboard'));
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ])->onlyInput('email');
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'company_name' => ['required', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', 'min:6'],
            'industry' => ['nullable', 'string', 'max:100'],
        ]);

        $company = Company::create([
            'name' => $validated['company_name'],
            'industry' => $validated['industry'] ?? 'Plumbing & Pipefitting',
            'plan' => 'starter',
            'onboarding_completed' => false,
            'default_hourly_rate' => 35.00,
            'default_travel_rate' => 20.00,
        ]);

        $user = User::create([
            'company_id' => $company->id,
            'name' => $validated['name'],
            'email' => $validated['email'],
            'role' => 'owner',
            'password' => Hash::make($validated['password']),
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('onboarding.index');
    }

    public function redirectToGoogle(Request $request)
    {
        $clientId = config('services.google.client_id');
        $clientSecret = config('services.google.client_secret');
        $redirectUri = config('services.google.redirect') ?: route('auth.google.callback');

        if (!$clientId || !$clientSecret) {
            return redirect()->route('login')->withErrors([
                'google' => 'Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.',
            ]);
        }

        $state = Str::random(40);
        $request->session()->put('google_oauth_state', $state);

        $query = http_build_query([
            'client_id' => $clientId,
            'redirect_uri' => $redirectUri,
            'response_type' => 'code',
            'scope' => 'openid email profile',
            'state' => $state,
            'prompt' => 'select_account',
        ]);

        return redirect()->away('https://accounts.google.com/o/oauth2/v2/auth?' . $query);
    }

    public function handleGoogleCallback(Request $request)
    {
        $clientId = config('services.google.client_id');
        $clientSecret = config('services.google.client_secret');
        $redirectUri = config('services.google.redirect') ?: route('auth.google.callback');

        if (!$clientId || !$clientSecret) {
            return redirect()->route('login')->withErrors([
                'google' => 'Google Sign-In is not configured yet.',
            ]);
        }

        $expectedState = (string) $request->session()->pull('google_oauth_state', '');
        $receivedState = (string) $request->query('state', '');

        if ($expectedState === '' || $receivedState === '' || !hash_equals($expectedState, $receivedState)) {
            return redirect()->route('login')->withErrors([
                'google' => 'Invalid Google sign-in session. Please try again.',
            ]);
        }

        if ($request->filled('error')) {
            return redirect()->route('login')->withErrors([
                'google' => 'Google sign-in was cancelled.',
            ]);
        }

        $code = (string) $request->query('code', '');
        if ($code === '') {
            return redirect()->route('login')->withErrors([
                'google' => 'Missing authorization code from Google.',
            ]);
        }

        $tokenResponse = Http::asForm()->post('https://oauth2.googleapis.com/token', [
            'code' => $code,
            'client_id' => $clientId,
            'client_secret' => $clientSecret,
            'redirect_uri' => $redirectUri,
            'grant_type' => 'authorization_code',
        ]);

        if (!$tokenResponse->ok() || !$tokenResponse->json('access_token')) {
            return redirect()->route('login')->withErrors([
                'google' => 'Unable to complete Google sign-in. Please verify your OAuth credentials.',
            ]);
        }

        $profileResponse = Http::withToken($tokenResponse->json('access_token'))
            ->get('https://openidconnect.googleapis.com/v1/userinfo');

        if (!$profileResponse->ok()) {
            return redirect()->route('login')->withErrors([
                'google' => 'Unable to retrieve Google account profile.',
            ]);
        }

        $email = strtolower(trim((string) $profileResponse->json('email', '')));
        $emailVerified = (bool) $profileResponse->json('email_verified', false);
        $name = trim((string) $profileResponse->json('name', ''));

        if ($email === '' || !$emailVerified) {
            return redirect()->route('login')->withErrors([
                'google' => 'Your Google account must have a verified email address.',
            ]);
        }

        $user = User::where('email', $email)->first();

        if (!$user) {
            $companyName = ($name !== '' ? $name : Str::before($email, '@')) . ' Workspace';

            $company = Company::create([
                'name' => $companyName,
                'industry' => 'Plumbing & Pipefitting',
                'plan' => 'starter',
                'onboarding_completed' => false,
                'default_hourly_rate' => 35.00,
                'default_travel_rate' => 20.00,
            ]);

            $user = User::create([
                'company_id' => $company->id,
                'name' => $name !== '' ? $name : Str::before($email, '@'),
                'email' => $email,
                'role' => 'owner',
                'password' => Hash::make(Str::random(40)),
            ]);
        }

        Auth::login($user, true);
        $request->session()->regenerate();

        if ($user->company && !$user->company->onboarding_completed) {
            return redirect()->route('onboarding.index');
        }

        return redirect()->intended(route('dashboard'));
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect()->route('login');
    }
}
