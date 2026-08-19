

var app = {};

app.tumUrunler = [];


app.init = function() {
    app.dashboardYukle();
    app.kategorileriYukle();
    app.urunleriYukle();
    app.kategoriListesiniYukle();
};


app.dashboardYukle = function() {
    dashboardGetir().then(function(data) {
        if (data.success) {
            dashboardGuncelle(data.data);
        }
    });
};


app.kategorileriYukle = function() {
    kategorileriGetir().then(function(data) {
        if (data.success) {
            kategorileriDoldur(data.data);
        }
    });
};


app.kategoriListesiniYukle = function() {
    kategorileriGetir().then(function(data) {
        if (data.success) {
            kategoriListesiniGuncelle(data.data);
        }
    });
};


app.urunleriYukle = function() {
    urunleriGetir().then(function(data) {
        if (data.success) {
            app.tumUrunler = data.data;
            app.filtrele();
            uyariBariniGuncelle(app.tumUrunler);
        }
    });
};


app.filtrele = function() {
    var arama = document.getElementById('searchInput').value.toLowerCase().trim();
    var kategoriID = document.getElementById('categoryFilter').value;
    
    var filtrelenmis = app.tumUrunler;
    
    if (arama) {
        var temp = [];
        for (var i = 0; i < filtrelenmis.length; i++) {
            if (filtrelenmis[i].UrunADI.toLowerCase().includes(arama)) {
                temp.push(filtrelenmis[i]);
            }
        }
        filtrelenmis = temp;
    }
    
    if (kategoriID) {
        var temp2 = [];
        for (var i = 0; i < filtrelenmis.length; i++) {
            if (filtrelenmis[i].KategoriID == kategoriID) {
                temp2.push(filtrelenmis[i]);
            }
        }
        filtrelenmis = temp2;
    }
    
    urunListesiniGuncelle(filtrelenmis);
    sonucSayisiniGuncelle(filtrelenmis.length);
};


app.urunEkle = function() {
    var name = document.getElementById('productName').value.trim();
    var price = document.getElementById('productPrice').value.trim();
    var stock = document.getElementById('productStock').value.trim();
    var kritik = document.getElementById('productKritik').value.trim();
    var cat = document.getElementById('productCategory').value;
    
    if (!name) {
        mesajGoster('Urun adi bos birakilamaz!', 'error');
        document.getElementById('productName').focus();
        return;
    }
    if (!price || parseFloat(price) <= 0) {
        mesajGoster('Fiyat 0\'dan buyuk olmali!', 'error');
        document.getElementById('productPrice').focus();
        return;
    }
    if (!stock || parseInt(stock) < 0) {
        mesajGoster('Stok miktari eksi olamaz!', 'error');
        document.getElementById('productStock').focus();
        return;
    }
    if (!cat) {
        mesajGoster('Lutfen bir kategori secin!', 'error');
        document.getElementById('productCategory').focus();
        return;
    }
    
    var data = {
        UrunADI: name,
        Fiyat: parseFloat(price),
        StokAdedi: parseInt(stock),
        KritikStokSeviyesi: parseInt(kritik) || 5,
        KategoriID: parseInt(cat)
    };
    
    urunEkleApi(data).then(function(result) {
        if (result.success) {
            mesajGoster('Urun eklendi!', 'success');
            document.getElementById('productName').value = '';
            document.getElementById('productPrice').value = '';
            document.getElementById('productStock').value = '';
            document.getElementById('productKritik').value = '5';
            document.getElementById('productCategory').value = '';
            app.urunleriYukle();
            app.dashboardYukle();
        } else {
            mesajGoster('Hata: ' + result.message, 'error');
        }
    });
};


app.urunSil = function(id) {
    if (!confirm('Silmek istediginize emin misiniz?')) return;
    urunSilApi(id).then(function(data) {
        if (data.success) {
            mesajGoster('Silindi!', 'success');
            app.urunleriYukle();
            app.dashboardYukle();
        } else {
            mesajGoster('Hata: ' + data.message, 'error');
        }
    });
};


app.modalAc = function(id) {
    for (var i = 0; i < app.tumUrunler.length; i++) {
        if (app.tumUrunler[i].UrunID === id) {
            modalAc(app.tumUrunler[i]);
            break;
        }
    }
};


app.modalKapat = function() {
    modalKapat();
};


app.urunGuncelle = function() {
    var id = document.getElementById('editId').value;
    var name = document.getElementById('editName').value.trim();
    var price = document.getElementById('editPrice').value.trim();
    var stock = document.getElementById('editStock').value.trim();
    var kritik = document.getElementById('editKritik').value.trim();
    var cat = document.getElementById('editCategory').value;
    
    if (!name) {
        mesajGoster('Urun adi bos birakilamaz!', 'error');
        document.getElementById('editName').focus();
        return;
    }
    if (!price || parseFloat(price) <= 0) {
        mesajGoster('Fiyat 0\'dan buyuk olmali!', 'error');
        document.getElementById('editPrice').focus();
        return;
    }
    if (!stock || parseInt(stock) < 0) {
        mesajGoster('Stok miktari eksi olamaz!', 'error');
        document.getElementById('editStock').focus();
        return;
    }
    
    var data = {
        UrunID: parseInt(id),
        UrunADI: name,
        Fiyat: parseFloat(price),
        StokAdedi: parseInt(stock),
        KritikStokSeviyesi: parseInt(kritik) || 5,
        KategoriID: cat ? parseInt(cat) : null
    };
    
    urunGuncelleApi(data).then(function(result) {
        if (result.success) {
            mesajGoster('Guncellendi!', 'success');
            app.modalKapat();
            app.urunleriYukle();
            app.dashboardYukle();
        } else {
            mesajGoster('Hata: ' + result.message, 'error');
        }
    });
};


app.stokGuncelle = function(id, action) {
    stokGuncelleApi(id, action).then(function(data) {
        if (data.success) {
            mesajGoster(data.message, 'success');
            app.urunleriYukle();
            app.dashboardYukle();
        } else {
            mesajGoster('Hata: ' + data.message, 'error');
        }
    });
};


app.kategoriEkle = function() {
    var name = document.getElementById('categoryName').value.trim();
    if (!name) {
        mesajGoster('Kategori adi bos birakilamaz!', 'error');
        return;
    }
    kategoriEkleApi({ KategoriADI: name }).then(function(data) {
        if (data.success) {
            mesajGoster('Kategori eklendi!', 'success');
            document.getElementById('categoryName').value = '';
            app.kategorileriYukle();
            app.kategoriListesiniYukle();
        } else {
            mesajGoster('Hata: ' + data.message, 'error');
        }
    });
};


app.csvIndir = function() {
    if (app.tumUrunler.length === 0) {
        mesajGoster('Indirilecek urun yok!', 'error');
        return;
    }
    
    var baslik = 'ID,Urun Adi,Kategori,Fiyat,Stok,Kritik Stok,Durum\n';
    var veriler = '';
    
    for (var i = 0; i < app.tumUrunler.length; i++) {
        var p = app.tumUrunler[i];
        var kategori = p.KategoriADI || 'Kategorisiz';
        var durum = (p.StokAdedi <= p.KritikStokSeviyesi) ? 'Kritik' : 'Normal';
        
        veriler += p.UrunID + ',' +
                   p.UrunADI + ',' +
                   kategori + ',' +
                   p.Fiyat + ',' +
                   p.StokAdedi + ',' +
                   p.KritikStokSeviyesi + ',' +
                   durum + '\n';
    }
    
    var csv = baslik + veriler;
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'envanter_raporu_' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    mesajGoster('Rapor indirildi!', 'success');
};


window.onload = function() {
    app.init();
};


window.app = app;