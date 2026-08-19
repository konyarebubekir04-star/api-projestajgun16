<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../db.php';

$data = json_decode(file_get_contents('php://input'), true);  

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Veri alinamadi!']);  
    exit;
}

$urun_adi = trim($data['UrunADI'] ?? '');
$fiyat = isset($data['Fiyat']) ? floatval($data['Fiyat']) : -1;
$stok = isset($data['StokAdedi']) ? intval($data['StokAdedi']) : -1;
$kritik_stok = isset($data['KritikStokSeviyesi']) ? intval($data['KritikStokSeviyesi']) : 5;
$kategori_id = isset($data['KategoriID']) ? intval($data['KategoriID']) : 0;

if (empty($urun_adi)) {
    echo json_encode(['success' => false, 'message' => 'Urun adi bos birakilamaz!']);
    exit;
}
if ($fiyat <= 0) {
    echo json_encode(['success' => false, 'message' => 'Fiyat 0\'dan buyuk olmali!']);
    exit;
}
if ($stok < 0) {
    echo json_encode(['success' => false, 'message' => 'Stok miktari eksi olamaz!']);
    exit;
}
if ($kategori_id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Kategori seciniz!']);
    exit;
}

try {
    $sql = "INSERT INTO urunler (UrunADI, Fiyat, StokAdedi, KritikStokSeviyesi, KategoriID) 
            VALUES (:urun_adi, :fiyat, :stok, :kritik_stok, :kategori_id)";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        ':urun_adi' => htmlspecialchars($urun_adi),
        ':fiyat' => $fiyat,
        ':stok' => $stok,
        ':kritik_stok' => $kritik_stok,
        ':kategori_id' => $kategori_id
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Urun eklendi!'
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Hata: ' . $e->getMessage()
    ]);
}
?>