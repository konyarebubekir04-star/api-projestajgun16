<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');  
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['UrunID'])) {
    echo json_encode(['success' => false, 'message' => 'ID gerekli!']); 
    exit;
}

$id = intval($data['UrunID']);
$action = $data['action'] ?? '';

if (!in_array($action, ['increase', 'decrease'])) {
    echo json_encode(['success' => false, 'message' => 'Gecersiz islem!']);  
    exit;
}

try {
    if ($action === 'increase') {
        $sql = "UPDATE urunler SET StokAdedi = StokAdedi + 1 WHERE UrunID = :id";
    } else {
        $sql = "UPDATE urunler SET StokAdedi = StokAdedi - 1 WHERE UrunID = :id AND StokAdedi > 0";
    }
    
    $stmt = $conn->prepare($sql);
    $stmt->execute([':id' => $id]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode([
            'success' => true,
            'message' => $action === 'increase' ? 'Stok artirildi!' : 'Stok azaltildi!'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Stok guncellenemedi!'
        ]);
    }
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Hata: ' . $e->getMessage()
    ]);
}
?>