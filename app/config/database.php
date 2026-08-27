<?php
/**
 * Database Singleton Configuration (PDO)
 * Yasmeen Maternity & Medical Center — Lahore, Pakistan
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'yasmeen_hospital');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

class Database {
    private static ?PDO $instance = null;

    private function __construct() {}
    private function __clone() {}

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];

            try {
                self::$instance = new PDO($dsn, DB_USER, DB_PASS, $options);
            } catch (PDOException $e) {
                // Friendly error handling
                if (defined('APP_ENV') && APP_ENV === 'development') {
                    die("Database Connection Error: " . $e->getMessage());
                } else {
                    die("A database connection error occurred. Please contact the system administrator.");
                }
            }
        }

        return self::$instance;
    }
}
