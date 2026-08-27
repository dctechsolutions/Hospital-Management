<?php
/**
 * Application Configuration
 * Yasmeen Maternity & Medical Center — Lahore, Pakistan
 */

if (!defined('APP_INIT')) {
    define('APP_INIT', true);
}

// Environment: 'development' or 'production'
define('APP_ENV', 'development');

// Base URL for XAMPP
define('BASE_URL', 'http://localhost/yasmeen-hospital/');
define('APP_NAME', 'Yasmeen Maternity & Medical Center');
define('APP_LOCATION', 'Near Raiwind / Sundar Road, Lahore, Pakistan');

// Session security
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', 1);
    ini_set('session.use_only_cookies', 1);
    session_start();
}

// Error reporting based on environment
if (APP_ENV === 'development') {
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', 0);
    ini_set('display_startup_errors', 0);
    error_reporting(0);
}
