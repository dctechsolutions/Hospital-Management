<?php
/**
 * Utility Helpers
 * Yasmeen Maternity & Medical Center — Lahore, Pakistan
 */

function formatPKR(float $amount): string {
    return '₨ ' . number_format($amount, 2);
}

function sanitize(string $data): string {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

function calculateEDD(string $lmpDate): string {
    // Naegele's Rule: LMP + 280 days (40 weeks)
    $lmp = new DateTime($lmpDate);
    $lmp->modify('+280 days');
    return $lmp->format('Y-m-d');
}

function calculateGestationalWeeks(string $lmpDate): float {
    $lmp = new DateTime($lmpDate);
    $now = new DateTime();
    $diff = $now->diff($lmp);
    $days = $diff->days;
    return round($days / 7, 1);
}

function calculateBMI(float $weightKg, float $heightCm): float {
    if ($heightCm <= 0) return 0;
    $heightM = $heightCm / 100;
    return round($weightKg / ($heightM * $heightM), 2);
}

function logAudit(string $action, string $module, string $description): void {
    try {
        $db = Database::getConnection();
        $user = getCurrentUser();
        $stmt = $db->prepare("INSERT INTO audit_logs (user_id, user_name, user_role, action, module, description, ip_address) VALUES (:uid, :uname, :urole, :act, :mod, :desc, :ip)");
        $stmt->execute([
            ':uid'   => $user['id'] ?? null,
            ':uname' => $user['full_name'] ?? 'System',
            ':urole' => $user['role'] ?? 'Guest',
            ':act'   => $action,
            ':mod'   => $module,
            ':desc'  => $description,
            ':ip'    => $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1'
        ]);
    } catch (Exception $e) {
        // Silently skip audit error if table missing
    }
}
