<?php
/**
 * Authentication & RBAC Helper Functions
 * Yasmeen Maternity & Medical Center — Lahore, Pakistan
 */

function isAuthenticated(): bool {
    return isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
}

function getCurrentUser(): ?array {
    if (!isAuthenticated()) {
        return null;
    }
    return [
        'id'        => $_SESSION['user_id'],
        'username'  => $_SESSION['username'] ?? '',
        'full_name' => $_SESSION['full_name'] ?? '',
        'role'      => $_SESSION['role'] ?? '',
        'email'     => $_SESSION['email'] ?? '',
    ];
}

function hasRole(array|string $roles): bool {
    if (!isAuthenticated()) return false;
    $currentRole = $_SESSION['role'] ?? '';
    if (is_array($roles)) {
        return in_array($currentRole, $roles, true);
    }
    return $currentRole === $roles;
}

function requireAuth(): void {
    if (!isAuthenticated()) {
        header('Location: ' . BASE_URL . 'index.php?route=login');
        exit;
    }
}

function requireRole(array|string $roles): void {
    requireAuth();
    if (!hasRole($roles)) {
        http_response_code(403);
        die("403 Forbidden: You do not have sufficient permissions to access this clinical module.");
    }
}
