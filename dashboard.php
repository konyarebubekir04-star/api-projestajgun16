<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../db.php';

try {
    $sql1 = "SELECT COUNT(*) as toplam_urun FROM urunler";
    $stmt1 = $conn->query($sql1);
    $toplamUrun = $stmt1->fetch(PDO::FETCH_ASSOC);

    $sql2 = "SELECT SUM(StokAdedi) as toplam_stok FROM urunler";
    $stmt2 = $conn->query($sql2);
    $toplamStok = $stmt2->fetch(PDO::FETCH_ASSOC);

    $sql3 = "SELECT SUM(Fiyat * StokAdedi) as toplam_maliyet FROM urunler";    
    $stmt3 = $conn->query($sql3);
    $toplamMaliyet = $stmt3->fetch(PDO::FETCH_ASSOC);

    $sql4 = "SELECT COUNT(*) as kritik_stok FROM urunler WHERE StokAdedi <= KritikStokSeviyesi";
    $stmt4 = $conn->query($sql4);
    $kritikStok = $stmt4->fetch(PDO::FETCH_ASSOC);

    $sql5 = "SELECT UrunADI, Fiyat FROM urunler ORDER BY Fiyat DESC LIMIT 1";
    $stmt5 = $conn->query($sql5);
    $enPahali = $stmt5->fetch(PDO::FETCH_ASSOC);

    $sql6 = "SELECT UrunADI, Fiyat FROM urunler ORDER BY Fiyat ASC LIMIT 1";
    $stmt6 = $conn->query($sql6);
    $enUcuz = $stmt6->fetch(PDO::FETCH_ASSOC); 

    echo json_encode([
        'success' => true,
        'data' => [
            'toplam_urun' => (int)$toplamUrun['toplam_urun'],
            'toplam_stok' => (int)$toplamStok['toplam_stok'],
            'toplam_maliyet' => (float)$toplamMaliyet['toplam_maliyet'],
            'kritik_stok' => (int)$kritikStok['kritik_stok'],
            'en_pahali' => $enPahali ? htmlspecialchars($enPahali['UrunADI']) . ' (' . $enPahali['Fiyat'] . ' TL)' : 'Urun yok',
            'en_ucuz' => $enUcuz ? htmlspecialchars($enUcuz['UrunADI']) . ' (' . $enUcuz['Fiyat'] . ' TL)' : 'Urun yok'
        ]
    ]);
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Dashboard verileri alinamadi: ' . $e->getMessage()
    ]);
}
?>