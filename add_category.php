<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../db.php';

$data = json_decode(file_get_contents('php://input'), true);

$kategori_adi = trim($data['KategoriADI'] ?? '');

if (empty($kategori_adi)) {
    echo json_encode([
        'success' => false,
        'message' => 'Kategori adi bos birakilamaz!'  
    ]);
    exit;
}

try {
    $sql = "INSERT INTO kategoriler (KategoriADI) VALUES (:kategori_adi)"; 
    $stmt = $conn->prepare($sql);
    $stmt->execute([':kategori_adi' => htmlspecialchars($kategori_adi)]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Kategori eklendi!'
    ]);
} catch(PDOException $e) { 
    echo json_encode([
        'success' => false,
        'message' => 'Ekleme hatasi: ' . $e->getMessage()
    ]);
}
?>