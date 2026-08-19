<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: PUT');
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['UrunID'])) {
    echo json_encode(['success' => false, 'message' => 'Urun ID gerekli!']);
    exit;
}

$id = intval($data['UrunID']);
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

try {
    $sql = "UPDATE urunler 
            SET UrunADI = :urun_adi, 
                Fiyat = :fiyat, 
                StokAdedi = :stok, 
                KritikStokSeviyesi = :kritik_stok,
                KategoriID = :kategori_id 
            WHERE UrunID = :id";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        ':id' => $id,
        ':urun_adi' => htmlspecialchars($urun_adi),
        ':fiyat' => $fiyat,
        ':stok' => $stok,
        ':kritik_stok' => $kritik_stok,
        ':kategori_id' => $kategori_id > 0 ? $kategori_id : null
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Urun guncellendi!'
    ]);
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Hata: ' . $e->getMessage()
    ]);
}
?>