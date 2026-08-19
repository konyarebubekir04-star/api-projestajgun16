-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Anamakine: 127.0.0.1:3306
-- Üretim Zamanı: 13 Ağu 2026, 10:36:00
-- Sunucu sürümü: 8.4.7
-- PHP Sürümü: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Veritabanı: `envanterdb`
--

DELIMITER $$
--
-- Yordamlar
--
DROP PROCEDURE IF EXISTS `StokGuncelle`$$
CREATE DEFINER=`root`@`localhost` PROCEDURE `StokGuncelle` (IN `p_UrunID` INT, IN `p_YeniStok` INT)   UPDATE `urunler` SET `StokAdedi` = p_YeniStok WHERE `UrunID` = p_UrunID$$

DROP PROCEDURE IF EXISTS `urunEkle`$$
CREATE DEFINER=`root`@`localhost` PROCEDURE `urunEkle` (IN `p_ad` VARCHAR(100), IN `p_kategori` INT, IN `p_stok` INT, IN `p_fiyat` DECIMAL(10,2))   BEGIN
    INSERT INTO urunler (UrunADI, KategoriID, StokAdedi, Fiyat)
    VALUES (p_ad, p_kategori, p_stok, p_fiyat);
END$$

DROP PROCEDURE IF EXISTS `urun_ekle`$$
CREATE DEFINER=`root`@`localhost` PROCEDURE `urun_ekle` (IN `p_ad` VARCHAR(100), IN `p_fiyat` DECIMAL(10,2), IN `p_stok` INT)   BEGIN
    INSERT INTO urunler (ad, fiyat, stok) 
    VALUES (p_ad, p_fiyat, p_stok);
END$$

DROP PROCEDURE IF EXISTS `urun_sil`$$
CREATE DEFINER=`root`@`localhost` PROCEDURE `urun_sil` (IN `p_id` INT)   BEGIN
    DELETE FROM urunler WHERE id = p_id;
END$$

DROP PROCEDURE IF EXISTS `YeniUrunEkle`$$
CREATE DEFINER=`root`@`localhost` PROCEDURE `YeniUrunEkle` (IN `p_UrunADI` VARCHAR(150), IN `p_StokAdedi` INT, IN `p_KritikStokSeviyesi` INT, IN `p_KategoriID` INT, IN `p_Fiyat` DECIMAL(10,2))   INSERT INTO `urunler` (`UrunADI`, `StokAdedi`, `KritikStokSeviyesi`, `KategoriID`, `Fiyat`)
VALUES (p_UrunADI, p_StokAdedi, p_KritikStokSeviyesi, p_KategoriID, p_Fiyat)$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Görünüm yapısı durumu `envanter_listesi`
-- (Asıl görünüm için aşağıya bakın)
--
DROP VIEW IF EXISTS `envanter_listesi`;
CREATE TABLE IF NOT EXISTS `envanter_listesi` (
`Fiyat` decimal(10,2)
,`Kategori` varchar(100)
,`StokAdedi` int
,`UrunAdi` varchar(150)
);

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `kategoriler`
--

DROP TABLE IF EXISTS `kategoriler`;
CREATE TABLE IF NOT EXISTS `kategoriler` (
  `KategoriID` int NOT NULL AUTO_INCREMENT,
  `KategoriADI` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`KategoriID`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Tablo döküm verisi `kategoriler`
--

INSERT INTO `kategoriler` (`KategoriID`, `KategoriADI`) VALUES
(1, 'Dokunmatik Ekranlar'),
(2, 'Yazıcılar'),
(3, 'Barkod Okuyucular'),
(4, 'Çekmece'),
(5, 'POS Cihazları'),
(6, 'Switch'),
(7, 'Router'),
(8, 'Klavye Mouse'),
(9, 'Güç Kaynağı'),
(10, 'SSD'),
(11, 'RAM'),
(12, 'Kablolar'),
(13, 'bekir');

-- --------------------------------------------------------

--
-- Tablo için tablo yapısı `urunler`
--

DROP TABLE IF EXISTS `urunler`;
CREATE TABLE IF NOT EXISTS `urunler` (
  `UrunID` int NOT NULL AUTO_INCREMENT,
  `UrunADI` varchar(150) COLLATE utf8mb4_general_ci NOT NULL,
  `StokAdedi` int NOT NULL,
  `KritikStokSeviyesi` int NOT NULL,
  `Fiyat` decimal(10,2) NOT NULL DEFAULT '0.00',
  `KategoriID` int NOT NULL,
  PRIMARY KEY (`UrunID`),
  KEY `KategoriID` (`KategoriID`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Tablo döküm verisi `urunler`
--

INSERT INTO `urunler` (`UrunID`, `UrunADI`, `StokAdedi`, `KritikStokSeviyesi`, `Fiyat`, `KategoriID`) VALUES
(1, 'Dokunmatik Panel', 16, 5, 200.00, 1),
(2, 'HP Yazıcı', 17, 3, 500.00, 2),
(3, 'Barkod Okuyucu', 24, 2, 150.00, 3),
(4, 'POS Cihazı', 8, 4, 400.00, 4),
(5, 'Switch 24 Port', 9, 2, 100.00, 5),
(6, 'Router', 9, 3, 200.00, 6),
(7, 'Klavye Mouse Set', 21, 5, 150.00, 7),
(8, 'SSD 512GB', 9, 3, 600.00, 8),
(9, 'RAM 16GB', 9, 2, 450.00, 9),
(17, 'bekir', 200, 5, 100.00, 3),
(19, 'türkiye', 2, 5, 999.00, 9),
(20, 'toyota', 5, 5, 150.00, 13);

-- --------------------------------------------------------

--
-- Görünüm yapısı `envanter_listesi`
--
DROP TABLE IF EXISTS `envanter_listesi`;

DROP VIEW IF EXISTS `envanter_listesi`;
CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `envanter_listesi`  AS SELECT `u`.`UrunADI` AS `UrunAdi`, `k`.`KategoriADI` AS `Kategori`, `u`.`StokAdedi` AS `StokAdedi`, `u`.`Fiyat` AS `Fiyat` FROM (`urunler` `u` join `kategoriler` `k` on((`u`.`KategoriID` = `k`.`KategoriID`))) ;

--
-- Dökümü yapılmış tablolar için kısıtlamalar
--

--
-- Tablo kısıtlamaları `urunler`
--
ALTER TABLE `urunler`
  ADD CONSTRAINT `urunler_ibfk_1` FOREIGN KEY (`KategoriID`) REFERENCES `kategoriler` (`KategoriID`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
