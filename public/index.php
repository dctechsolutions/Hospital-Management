<?php
/**
 * Main Application Router & Entry Point
 * Yasmeen Maternity & Medical Center — Lahore, Pakistan
 */

define('APP_ROOT', dirname(__DIR__));
require_once APP_ROOT . '/app/config/config.php';
require_once APP_ROOT . '/app/config/database.php';
require_once APP_ROOT . '/app/helpers/auth.php';
require_once APP_ROOT . '/app/helpers/helpers.php';

$route = $_GET['route'] ?? 'dashboard';

// Simple MVC Routing for XAMPP
switch ($route) {
    case 'login':
        require_once APP_ROOT . '/views/auth/login.php';
        break;
    case 'logout':
        session_destroy();
        header('Location: ' . BASE_URL . 'index.php?route=login');
        exit;
    case 'dashboard':
    default:
        // By default redirect to login if unauthenticated
        if (!isAuthenticated()) {
            header('Location: ' . BASE_URL . 'index.php?route=login');
            exit;
        }
        require_once APP_ROOT . '/views/dashboard/index.php';
        break;
}
