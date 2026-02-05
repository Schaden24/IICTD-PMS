
<?php
session_start();
require 'db.php';

$error = null;
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $id = $_POST['userId'];
    $password = $_POST['password'];

    $stmt = $pdo->prepare("SELECT * FROM engineers WHERE id = ?");
    $stmt->execute([$id]);
    $user = $stmt->fetch();

    if ($user && $user['password'] === $password) {
        if ($user['status'] == 'Inactive') {
            $error = "Security Revoked: ID Deactivated.";
        } else {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_name'] = $user['first_name'] . ' ' . $user['last_name'];
            $_SESSION['role'] = ($user['designation'] == 'Senior Infrastructure Engineer') ? 'ADMIN' : 'USER';
            header('Location: index.php');
            exit;
        }
    } else {
        $error = "Authentication Failed: Invalid ID or Key.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>IICTD Gateway</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
</head>
<body class="gateway-body">
    <div class="gateway-card">
        <div class="login-logo">
            <img src="logo.png" alt="IICTD Seal">
        </div>
        <div style="text-align:center; margin-bottom:2rem;">
            <h1 style="font-size:2.25rem; font-weight:900; color:white; text-transform:uppercase; letter-spacing:-0.05em;">IICTD <span style="color:#64748b;">Gateway</span></h1>
            <p style="font-size:10px; font-weight:900; text-transform:uppercase; color:#64748b; letter-spacing:0.4em; margin-top:0.5rem;">Infrastructure & Security Command</p>
        </div>

        <?php if($error): ?>
            <div class="error-alert">
                <?= $error ?>
            </div>
        <?php endif; ?>

        <form method="POST">
            <div class="input-group">
                <label class="input-label">Terminal ID</label>
                <input type="text" name="userId" placeholder="ID Number" class="form-input" required autofocus>
            </div>
            <div class="input-group">
                <label class="input-label">Access Key</label>
                <input type="password" name="password" placeholder="••••••••" class="form-input" required>
            </div>
            <button type="submit" class="btn-primary">Establish Connection</button>
        </form>

        <div style="margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1.5rem;">
            <p style="font-size: 9px; font-weight: 900; color: #475569; text-transform: uppercase; letter-spacing: 0.2em;">Secure Environment established 1998</p>
        </div>
    </div>
</body>
</html>
